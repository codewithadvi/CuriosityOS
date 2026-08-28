import { CheckCircle2 } from 'lucide-react'

export default function TakeawaysList({ points }) {
  if (!points || points.length === 0) return null

  return (
    <div
      className="reveal rounded-xl border p-5 flex flex-col gap-3"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
        Remember this
      </div>
      {points.map((point, i) => (
        <div key={i} className="flex gap-2.5 items-start">
          <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--domain-accent)' }} />
          <p className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>
            {point}
          </p>
        </div>
      ))}
    </div>
  )
}
