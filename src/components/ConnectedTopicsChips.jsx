import { ArrowRight } from 'lucide-react'
import { useRabbitHole } from '../context/RabbitHoleProvider'

export default function ConnectedTopicsChips({ topics }) {
  const { dive } = useRabbitHole()

  return (
    <div className="flex gap-2 overflow-x-auto md:flex-wrap pb-2">
      {topics.map((topic, i) => (
        <button
          key={topic}
          onClick={() => dive(`/topic/${encodeURIComponent(topic)}`)}
          className="reveal-chip font-mono text-xs shrink-0 px-4 py-2 rounded-full border flex items-center gap-1.5 transition-colors"
          style={{ '--i': i, borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--domain-accent)'
            e.currentTarget.style.color = 'var(--domain-accent)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.color = ''
          }}
        >
          {topic}
          <ArrowRight size={12} />
        </button>
      ))}
    </div>
  )
}
