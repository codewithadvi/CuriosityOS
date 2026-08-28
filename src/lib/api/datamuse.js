// Datamuse — word associations, used as the etymology popup's
// "related words" row. Free, keyless.
import { safeFetchJson } from './utils'

export async function getRelatedWords(word, limit = 6) {
  const clean = word.toLowerCase().trim()
  if (!clean) return []

  let data = await safeFetchJson(`https://api.datamuse.com/words?rel_trg=${encodeURIComponent(clean)}&max=${limit}`)
  if (!Array.isArray(data) || data.length === 0) {
    // Fall back to "means like" when no trigger associations exist
    data = await safeFetchJson(`https://api.datamuse.com/words?ml=${encodeURIComponent(clean)}&max=${limit}`)
  }
  if (!Array.isArray(data)) return []

  return data.map((entry) => entry.word).filter(Boolean)
}

// True homophones (rel_hom) plus near-homophones (sounds-like) for the
// vocabulary card's "easily confused with" row.
export async function getHomophones(word, limit = 6) {
  const clean = word.toLowerCase().trim()
  if (!clean) return { exact: [], near: [] }

  const [hom, sl] = await Promise.all([
    safeFetchJson(`https://api.datamuse.com/words?rel_hom=${encodeURIComponent(clean)}&max=${limit}`),
    safeFetchJson(`https://api.datamuse.com/words?sl=${encodeURIComponent(clean)}&max=${limit + 4}`),
  ])

  const exact = Array.isArray(hom) ? hom.map((e) => e.word).filter(Boolean) : []
  const exactSet = new Set([clean, ...exact])
  const near = Array.isArray(sl)
    ? sl.map((e) => e.word).filter((w) => w && !exactSet.has(w)).slice(0, limit)
    : []

  return { exact, near }
}
