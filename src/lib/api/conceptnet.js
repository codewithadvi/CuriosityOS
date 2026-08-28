// ConceptNet — real semantic knowledge-graph relations (causes,
// used-for, made-of, related-to...) between concepts. Free, keyless.
// PRD §2.4: powers Connected Topics + the Rabbit Hole button, with
// Groq's own connected_topics array as the fallback if this is empty.
import { safeFetchJson } from './utils'

function toConceptSlug(term) {
  return encodeURIComponent(
    term
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_]/g, '')
  )
}

const RELATION_LABELS = {
  '/r/RelatedTo': 'related to',
  '/r/UsedFor': 'used for',
  '/r/Causes': 'causes',
  '/r/HasA': 'has a',
  '/r/PartOf': 'part of',
  '/r/MadeOf': 'made of',
  '/r/IsA': 'is a',
  '/r/CapableOf': 'capable of',
  '/r/HasSubevent': 'leads to',
  '/r/Antonym': 'opposite of',
}

// Returns up to `limit` { term, relation } pairs semantically linked
// to `topic`, deduped and excluding the topic itself.
export async function getRelatedConcepts(topic, limit = 5) {
  const slug = toConceptSlug(topic)
  if (!slug) return []

  const data = await safeFetchJson(`https://api.conceptnet.io/c/en/${slug}?limit=50`)
  const edges = data?.edges
  if (!Array.isArray(edges) || edges.length === 0) return []

  const selfLabel = topic.trim().toLowerCase()
  const seen = new Set([selfLabel])
  const results = []

  for (const edge of edges) {
    const startsHere = edge.start?.['@id']?.startsWith(`/c/en/${slug}`)
    const other = startsHere ? edge.end : edge.start
    if (!other || other.language !== 'en' || !other.label) continue

    const label = other.label.trim()
    const key = label.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)

    results.push({
      term: label,
      relation: RELATION_LABELS[edge.rel?.['@id']] ?? 'related to',
    })
    if (results.length >= limit) break
  }

  return results
}
