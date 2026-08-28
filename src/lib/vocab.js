// Vocabulary compositor — fuses three free sources into one word card:
//   Free Dictionary  -> phonetics, audio, plain meanings
//   Datamuse         -> homophones + near-homophones
//   Groq             -> etymology story, root siblings, mnemonic
// Every source is best-effort; a card renders with whatever arrives.
import { getWordInfo } from './api/dictionary'
import { getHomophones } from './api/datamuse'
import { etymonlineUrl } from './api/etymonline'
import { getWordCard } from './groq'
import { recordWord, getState } from './store'

export async function buildWordCard(word) {
  const clean = word.toLowerCase().trim()

  const cached = getState().words.find((w) => w.word === clean)
  if (cached && cached._full) return cached

  const [info, homs, ety] = await Promise.all([
    getWordInfo(clean).catch(() => null),
    getHomophones(clean).catch(() => ({ exact: [], near: [] })),
    getWordCard(clean).catch(() => null),
  ])

  const card = {
    word: clean,
    _full: true,
    phonetic: info?.phonetic ?? null,
    audio: info?.audio ?? null,
    meanings: info?.meanings ?? [],
    homophones: homs?.exact ?? [],
    nearHomophones: homs?.near ?? [],
    oneLine: ety?.one_line ?? null,
    rootLanguage: ety?.root_language ?? null,
    rootWord: ety?.root_word ?? null,
    rootMeaning: ety?.root_meaning ?? null,
    story: ety?.story ?? info?.origin ?? null,
    siblings: Array.isArray(ety?.siblings) ? ety.siblings : [],
    mnemonic: ety?.mnemonic ?? null,
    usedWell: ety?.used_well ?? null,
    etymonline: etymonlineUrl(clean),
    at: Date.now(),
  }

  recordWord(card)
  return card
}
