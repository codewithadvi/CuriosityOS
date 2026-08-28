import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { getRelatedConcepts } from '../lib/api/conceptnet'
import { getMoreConnections } from '../lib/groq'
import ConnectedTopicsChips from './ConnectedTopicsChips'

function dedupeMerge(primary, fallback, limit) {
  const seen = new Set()
  const merged = []
  for (const term of [...primary, ...fallback]) {
    const key = term.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    merged.push(term)
    if (merged.length >= limit) break
  }
  return merged
}

// PRD §2.4 — Connected Topics Engine. ConceptNet gives real
// knowledge-graph relations; Groq's own connected_topics (already
// in the topic JSON) is the fallback when ConceptNet has nothing,
// and also fills any remaining slots.
export default function ConnectedTopicsSection({ topic, fallbackTopics }) {
  const [conceptTerms, setConceptTerms] = useState([])
  const [rabbitHoleTerms, setRabbitHoleTerms] = useState([])
  const [rabbitHoleStatus, setRabbitHoleStatus] = useState('idle') // idle | loading | done | empty

  useEffect(() => {
    let cancelled = false
    setConceptTerms([])
    setRabbitHoleTerms([])
    setRabbitHoleStatus('idle')

    getRelatedConcepts(topic, 5).then((results) => {
      if (!cancelled) setConceptTerms(results.map((r) => r.term))
    })

    return () => {
      cancelled = true
    }
  }, [topic])

  const shown = dedupeMerge(conceptTerms, fallbackTopics ?? [], 5)
  const allShown = new Set([...shown, ...rabbitHoleTerms].map((t) => t.toLowerCase()))

  async function goDeeper() {
    setRabbitHoleStatus('loading')

    const conceptResults = await getRelatedConcepts(topic, 10)
    let fresh = conceptResults.map((r) => r.term).filter((t) => !allShown.has(t.toLowerCase()))

    // ConceptNet's free public API is often unreliable/empty — ask
    // Groq directly for more branches rather than dead-ending here.
    if (fresh.length === 0) {
      const groqResults = await getMoreConnections(topic, [...allShown])
      fresh = groqResults.filter((t) => !allShown.has(t.toLowerCase()))
    }

    if (fresh.length === 0) {
      setRabbitHoleStatus('empty')
      return
    }
    setRabbitHoleTerms(fresh.slice(0, 5))
    setRabbitHoleStatus('done')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          Connected topics
        </div>
        {rabbitHoleStatus !== 'done' && (
          <button
            onClick={goDeeper}
            disabled={rabbitHoleStatus === 'loading'}
            className="font-mono text-xs flex items-center gap-1.5"
            style={{ color: 'var(--domain-accent)', opacity: rabbitHoleStatus === 'loading' ? 0.5 : 1 }}
          >
            <Sparkles size={12} />
            {rabbitHoleStatus === 'loading' ? 'Digging...' : rabbitHoleStatus === 'empty' ? 'Nothing more' : 'Go deeper'}
          </button>
        )}
      </div>
      <ConnectedTopicsChips topics={[...shown, ...rabbitHoleTerms]} />
    </div>
  )
}
