import { useParams, Navigate } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { DOMAIN_BY_SLUG, domainAccentStyle } from '../data/domains'
import SearchBar from '../components/SearchBar'
import TopicCard from '../components/TopicCard'
import DomainAura from '../components/DomainAura'
import StarField from '../components/StarField'
import AtmosphereLayer from '../components/AtmosphereLayer'

export default function Domain() {
  const { id } = useParams()
  const domain = DOMAIN_BY_SLUG[id]

  if (!domain) return <Navigate to="/" replace />

  const Icon = Icons[domain.icon] ?? Icons.Circle

  return (
    <div
      className={`domain-page ${domain.themeClass} min-h-full px-6 py-16 relative`}
      style={domainAccentStyle(domain.slug)}
    >
      <AtmosphereLayer domain={domain.slug} />
      <DomainAura glow={`var(${domain.glowVar})`} slug={domain.slug} />

      {domain.themeClass === 'theme-machines' && <div className="dot-grid" />}
      {domain.themeClass === 'theme-body' && <div className="circuit-bg" />}
      {domain.themeClass === 'theme-space' && <StarField />}

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-4">
        <Icon size={44} style={{ color: 'var(--domain-accent)' }} />
        <h1 className="font-display domain-hook" style={{ fontSize: 'var(--text-4xl)' }}>
          {domain.name}
        </h1>
        <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}>
          {domain.tagline.toUpperCase()}
        </p>

        <div className="w-full mt-6">
          <SearchBar scopedPrefix={domain.name} />
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 text-left">
          {domain.seedTopics.map((topic) => (
            <TopicCard key={topic} topic={topic} />
          ))}
        </div>
      </div>
    </div>
  )
}
