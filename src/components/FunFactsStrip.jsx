import { Sparkles } from 'lucide-react'

export default function FunFactsStrip({ facts }) {
  if (!facts || facts.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
        Didn't know that
      </div>
      <div className="flex flex-col gap-2">
        {facts.map((fact, i) => (
          <div
            key={i}
            className="reveal flex gap-3 rounded-lg p-3 items-start"
            style={{ background: 'var(--domain-glow)' }}
          >
            <Sparkles size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--domain-accent)' }} />
            <p className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>
              {fact}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
