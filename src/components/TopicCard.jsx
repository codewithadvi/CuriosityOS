import { Link } from 'react-router-dom'

export default function TopicCard({ topic }) {
  return (
    <Link
      to={`/topic/${encodeURIComponent(topic)}`}
      className="topic-card block rounded-xl border p-6 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border)',
        borderTop: '3px solid var(--domain-accent)',
      }}
    >
      <span className="font-display text-lg leading-snug">{topic}</span>
    </Link>
  )
}
