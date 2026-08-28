export default function SoWhatBox({ text }) {
  return (
    <div
      className="reveal reveal-delay-3 px-5 py-4 rounded-r-md"
      style={{
        background: 'var(--domain-glow)',
        borderLeft: '3px solid var(--domain-accent)',
      }}
    >
      <div className="font-mono text-xs mb-1" style={{ color: 'var(--domain-accent)' }}>
        So what
      </div>
      <p className="font-body text-lg" style={{ color: 'var(--text-primary)' }}>
        {text}
      </p>
    </div>
  )
}
