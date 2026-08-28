export default function ErrorCard({ onRetry }) {
  return (
    <div
      className="w-full max-w-lg mx-auto mt-16 rounded-2xl border p-8 text-center flex flex-col items-center gap-4"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <p className="font-display text-xl">Hmm, that didn't come through.</p>
      <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
        Something went wrong reaching the Explain Engine. It's usually temporary.
      </p>
      <button
        onClick={onRetry}
        className="font-mono text-xs px-5 py-2.5 rounded-full mt-2 transition-colors"
        style={{ background: 'var(--domain-accent)', color: 'var(--bg-void)' }}
      >
        Try again
      </button>
    </div>
  )
}
