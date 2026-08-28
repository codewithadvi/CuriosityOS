import { highlightTerms } from '../lib/highlightTerms'

export default function MechanismSteps({ steps, terms, onTermClick }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
        How it works
      </div>
      <ol className="flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={i} className="reveal flex gap-4" style={{ animationDelay: `${i * 60}ms` }}>
            <span
              className="font-mono text-sm shrink-0 flex items-center justify-center rounded-full"
              style={{
                width: 28,
                height: 28,
                background: 'var(--domain-glow)',
                color: 'var(--domain-accent)',
              }}
            >
              {i + 1}
            </span>
            <p className="font-body text-base pt-0.5" style={{ lineHeight: 'var(--leading-read)' }}>
              {highlightTerms(step, terms, onTermClick)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
