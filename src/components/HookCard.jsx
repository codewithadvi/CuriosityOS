import { DOMAIN_BY_SLUG } from '../data/domains'

export default function HookCard({ hook, domain, difficulty }) {
  const domainInfo = DOMAIN_BY_SLUG[domain]

  return (
    <div className="reveal flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span
          className="font-mono text-xs px-2.5 py-1 rounded-full"
          style={{ background: 'var(--domain-glow)', color: 'var(--domain-accent)' }}
        >
          {domainInfo?.name ?? domain}
        </span>
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {difficulty}
        </span>
      </div>
      <h1 className="hook-line reveal-delay-1">{hook}</h1>
    </div>
  )
}
