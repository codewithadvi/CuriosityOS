import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'

export default function DomainCard({ domain }) {
  const Icon = Icons[domain.icon] ?? Icons.Circle

  return (
    <Link
      to={`/domain/${domain.slug}`}
      className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl border p-6 aspect-[1.2/1] text-center transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        borderColor: `color-mix(in srgb, var(${domain.accentVar}) 20%, transparent)`,
        background: `radial-gradient(circle at 50% 30%, var(${domain.glowVar}), transparent 70%)`,
      }}
    >
      <Icon size={40} style={{ color: `var(${domain.accentVar})` }} />
      <span className="font-display text-lg">{domain.name}</span>
      <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
        {domain.tagline}
      </span>
    </Link>
  )
}
