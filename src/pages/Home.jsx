import SearchBar from '../components/SearchBar'
import DomainCard from '../components/DomainCard'
import { DOMAINS } from '../data/domains'
import { surpriseTopic } from '../lib/surprise'
import { useRabbitHole } from '../context/RabbitHoleProvider'

export default function Home() {
  const { dive } = useRabbitHole()

  return (
    <div className="min-h-full flex flex-col items-center px-6 py-20 relative z-10">
      <div className="flex flex-col items-center text-center gap-3 mb-10">
        <h1 className="font-display font-light" style={{ fontSize: 'var(--text-hero)' }}>
          Curiosity OS
        </h1>
        <p className="font-body text-lg" style={{ color: 'var(--text-secondary)' }}>
          Everything you were never taught.
        </p>
        <p className="font-body italic" style={{ color: 'var(--text-muted)' }}>
          From how your fridge works to why empires fall.
        </p>
      </div>

      <SearchBar />

      <button
        onClick={() => dive(`/topic/${encodeURIComponent(surpriseTopic())}`)}
        className="font-mono text-xs mt-6 px-4 py-2 rounded-full border transition-colors"
        style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}
      >
        SURPRISE ME
      </button>

      <div className="w-full max-w-5xl mt-24">
        <h2
          className="font-mono text-sm mb-6 text-center"
          style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}
        >
          EXPLORE BY DOMAIN
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DOMAINS.map((domain) => (
            <DomainCard key={domain.slug} domain={domain} />
          ))}
        </div>
      </div>
    </div>
  )
}
