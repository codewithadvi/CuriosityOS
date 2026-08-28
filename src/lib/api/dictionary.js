// Free Dictionary API — definitions, phonetics, audio pronunciation.
// Free, keyless. Note: it does NOT reliably return a true etymology
// story (that field was deprecated upstream) — we surface whatever
// `origin` text it does have, and always offer the Etymonline deep
// link (src/lib/api/etymonline.js) as the real etymology source.
import { safeFetchJson } from './utils'

export async function getWordInfo(word) {
  const clean = word.toLowerCase().trim()
  if (!clean) return null

  const data = await safeFetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`)
  const entry = Array.isArray(data) ? data[0] : null
  if (!entry) return null

  const phoneticEntry = entry.phonetics?.find((p) => p.text) ?? {}
  const audio = entry.phonetics?.find((p) => p.audio)?.audio ?? null

  const meanings = (entry.meanings ?? []).slice(0, 3).map((m) => ({
    partOfSpeech: m.partOfSpeech,
    definition: m.definitions?.[0]?.definition ?? '',
  }))

  return {
    word: entry.word,
    phonetic: entry.phonetic ?? phoneticEntry.text ?? null,
    audio,
    origin: entry.origin ?? null,
    meanings,
  }
}
