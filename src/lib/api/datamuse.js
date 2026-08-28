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
