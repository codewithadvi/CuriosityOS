import { highlightTerms } from '../lib/highlightTerms'

export default function AnalogyBox({ text, terms, onTermClick }) {
  return (
    <div
      className="reveal rounded-xl border p-5"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <div className="font-mono text-xs mb-2" style={{ color: 'var(--domain-accent)' }}>
        Think of it like this
      </div>
      <p className="font-display italic" style={{ fontSize: 'var(--text-lg)', lineHeight: 'var(--leading-tight)' }}>
        {highlightTerms(text, terms, onTermClick)}
      </p>
    </div>
  )
}
