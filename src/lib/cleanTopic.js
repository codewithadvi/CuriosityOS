// Turn a raw topic phrase ("How the monsoon works (in the context of
// Earth & Geography)") into a tight noun phrase ("monsoon") that image
// and video search engines actually match well.
export function cleanTopic(raw = '') {
  return (
    raw
      .replace(/\s*\((?:in the context of|context:)[^)]*\)/gi, '')
      .replace(/^(?:(how|why|what|when|where|who|is|are|the|a|an|does|do|did|can)\s+){1,3}/i, '')
      .replace(/\b(work|works|working|explained|actually|really|happen|happens)\b/gi, '')
      .replace(/[?.!]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim() || raw.trim()
  )
}
