export default function InYourLifeBox({ text }) {
  return (
    <div
      className="reveal reveal-delay-3 px-5 py-4 rounded-md border"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <div className="font-mono text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
        In your life
      </div>
      <p className="font-body" style={{ color: 'var(--text-primary)' }}>
        {text}
      </p>
    </div>
  )
}
