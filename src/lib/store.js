// Local-first persistence. Everything lives in localStorage under one
// namespaced key so a single read/write round-trips the whole state.
// No backend, no accounts — this is a personal instrument.

const KEY = 'curiosity-os:v1'
const MAX_CACHE = 120

const EMPTY = {
  history: [], // [{ topic, slug, domain, at }]  newest first
  favorites: [], // [{ topic, slug, domain, at }]
  visitedCountries: [], // ISO A3 codes seen on the globe
  words: [], // vocabulary cards the user has opened, newest first
  cache: {}, // slug -> { data, at }   explain-engine responses
  streak: { count: 0, lastDay: null }, // lastDay = 'YYYY-MM-DD'
  skin: 'newsprint',
  reducedMotion: false,
}

// Cached snapshot: useSyncExternalStore needs a stable reference between
// writes, so we parse localStorage once and hand out the same object
// until the next mutation replaces it.
let snapshot = null

function read() {
  if (snapshot) return snapshot
  try {
    const raw = localStorage.getItem(KEY)
    snapshot = raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY }
  } catch {
    snapshot = { ...EMPTY }
  }
  return snapshot
}

function write(state) {
  snapshot = { ...state }
  try {
    localStorage.setItem(KEY, JSON.stringify(snapshot))
  } catch {
    // quota or private-mode — degrade silently, app still works in-memory
  }
  notify(snapshot)
}

// --- tiny pub/sub so React can subscribe via useSyncExternalStore ---
const listeners = new Set()
function notify(state) {
  for (const fn of listeners) fn(state)
}
export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export function getState() {
  return read()
}

// --- day helpers ---
function today() {
  return new Date().toISOString().slice(0, 10)
}
function yesterday() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

// --- mutations ---

export function recordVisit({ topic, slug, domain }) {
  const s = read()
  s.history = [
    { topic, slug, domain, at: Date.now() },
    ...s.history.filter((h) => h.slug !== slug),
  ].slice(0, 400)
  bumpStreak(s)
  write(s)
}

export function cacheTopic(slug, data) {
  const s = read()
  s.cache[slug] = { data, at: Date.now() }
  const slugs = Object.keys(s.cache)
  if (slugs.length > MAX_CACHE) {
    slugs
      .sort((a, b) => s.cache[a].at - s.cache[b].at)
      .slice(0, slugs.length - MAX_CACHE)
      .forEach((k) => delete s.cache[k])
  }
  write(s)
}

export function getCachedTopic(slug, maxAgeMs = 1000 * 60 * 60 * 24 * 14) {
  const entry = read().cache[slug]
  if (!entry) return null
  if (Date.now() - entry.at > maxAgeMs) return null
  return entry.data
}

export function toggleFavorite({ topic, slug, domain }) {
  const s = read()
  const exists = s.favorites.some((f) => f.slug === slug)
  s.favorites = exists
    ? s.favorites.filter((f) => f.slug !== slug)
    : [{ topic, slug, domain, at: Date.now() }, ...s.favorites]
  write(s)
  return !exists
}

export function isFavorite(slug) {
  return read().favorites.some((f) => f.slug === slug)
}

export function recordWord(card) {
  const s = read()
  s.words = [card, ...s.words.filter((w) => w.word !== card.word)].slice(0, 300)
  write(s)
}

export function markCountry(code) {
  const s = read()
  if (!s.visitedCountries.includes(code)) {
    s.visitedCountries = [...s.visitedCountries, code]
    write(s)
  }
}

export function setSkin(skin) {
  const s = read()
  s.skin = skin
  write(s)
}

export function setReducedMotion(on) {
  const s = read()
  s.reducedMotion = Boolean(on)
  write(s)
}

function bumpStreak(s) {
  const t = today()
  if (s.streak.lastDay === t) return
  s.streak = {
    count: s.streak.lastDay === yesterday() ? s.streak.count + 1 : 1,
    lastDay: t,
  }
}

// Deterministic pick-of-the-day: same set all day, changes at midnight.
export function daySeed(salt = '') {
  const str = today() + salt
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h += 0x6d2b79f5
    let x = Math.imul(h ^ (h >>> 15), 1 | h)
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}
