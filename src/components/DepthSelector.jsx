const LEVELS = [
  { key: 'spark', label: 'Spark' },
  { key: 'understand', label: 'Understand' },
  { key: 'deep_dive', label: 'Deep Dive' },
]

export default function DepthSelector({ value, onChange }) {
  return (
    <div
      className="reveal reveal-delay-2 inline-flex rounded-full overflow-hidden border w-fit"
      style={{ borderColor: 'var(--border)' }}
    >
      {LEVELS.map((level) => {
        const active = value === level.key
        return (
          <button
            key={level.key}
            onClick={() => onChange(level.key)}
            className="font-mono text-xs px-4"
            style={{
              height: 36,
              background: active ? 'var(--domain-accent)' : 'transparent',
              color: active ? 'var(--bg-void)' : 'var(--text-secondary)',
              transition: 'background 0.15s ease, color 0.15s ease',
            }}
          >
            {level.label}
          </button>
        )
      })}
    </div>
  )
}

export { LEVELS }
