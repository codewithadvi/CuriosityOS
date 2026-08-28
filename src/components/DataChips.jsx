import { useEffect, useState } from 'react'
import { getFacts } from '../lib/api/wikidata'

export default function DataChips({ topic }) {
  const [facts, setFacts] = useState(null)

  useEffect(() => {
    let cancelled = false
    setFacts(null)
    getFacts(topic).then((result) => {
      if (!cancelled) setFacts(result)
    })
    return () => {
      cancelled = true
    }
  }, [topic])

  if (!facts || facts.chips.length === 0) return null

  return (
    <div className="reveal flex flex-wrap gap-2">
      {facts.chips.map((chip) => (
        <div
          key={chip.label}
          className="font-mono text-xs px-3 py-1.5 rounded-lg border flex items-center gap-1.5"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>{chip.label}</span>
          <span style={{ color: 'var(--domain-accent)' }}>{chip.value}</span>
        </div>
      ))}
    </div>
  )
}
