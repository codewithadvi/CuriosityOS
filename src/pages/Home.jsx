import SearchBar from '../components/SearchBar'
import DomainCard from '../components/DomainCard'
import FrontPage from '../components/FrontPage'
import { DOMAINS } from '../data/domains'
import { surpriseTopic } from '../lib/surprise'
import { useRabbitHole } from '../context/RabbitHoleProvider'
import { useStore } from '../lib/useStore'

export default function Home() {
  const { dive } = useRabbitHole()
  const streak = useStore((s) => s.streak)

  return (
    <div className="min-h-full flex flex-col items-center px-6 py-16 relative z-10 gap-16">
      <FrontPage />

      <div className="w-full max-w-2xl flex flex-col items-center gap-4">
        <SearchBar />
        <div className="flex items-center gap-3">
          <button
            onClick={() => dive(`/topic/${encodeURIComponent(surpriseTopic())}`)}
            className="font-mono text-xs px-4 py-2 rounded-full border transition-colors"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}
          >
            SURPRISE ME
          </button>
          {streak.count > 0 && (
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              DAY {streak.count} OF A STREAK
            </span>
          )}
        </div>
      </div>

      <div className="w-full max-w-5xl">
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
