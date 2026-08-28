import { DOMAINS } from '../data/domains'
import { daySeed, getState } from './store'

// Today's front page. Deterministic for the whole day: the same five
// stories until midnight. Lightly weighted toward the domain you last
// explored so the paper feels like it knows you, with the rest spread
// wide across fields you have not touched.
export function dailyLineup(count = 5) {
  const rnd = daySeed('digest')
  const state = getState()
  const seen = new Set(state.history.map((h) => h.slug))
  const lastDomain = state.history[0]?.domain

  const pools = DOMAINS.map((d) => ({
    domain: d.slug,
    topics: d.seedTopics.filter((t) => !seen.has(t.toLowerCase().trim())),
  })).filter((p) => p.topics.length)

  const source = pools.length ? pools : DOMAINS.map((d) => ({ domain: d.slug, topics: d.seedTopics }))

  const picks = []
  const usedDomains = new Set()

  // lead story: prefer the domain you were last in
  const lead = source.find((p) => p.domain === lastDomain) ?? source[Math.floor(rnd() * source.length)]
  picks.push(pick(lead, rnd))
  usedDomains.add(lead.domain)

  // remaining: one per fresh domain, shuffled
  const rest = shuffle(source.filter((p) => !usedDomains.has(p.domain)), rnd)
  for (const p of rest) {
    if (picks.length >= count) break
    picks.push(pick(p, rnd))
  }
  while (picks.length < count && source.length) {
    picks.push(pick(source[Math.floor(rnd() * source.length)], rnd))
  }
  return picks
}

function pick(pool, rnd) {
  const topic = pool.topics[Math.floor(rnd() * pool.topics.length)]
  return { topic, domain: pool.domain, slug: topic.toLowerCase().trim() }
}

function shuffle(arr, rnd) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
