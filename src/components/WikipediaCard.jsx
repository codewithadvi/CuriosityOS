import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { getSummary } from '../lib/api/wikipedia'

export default function WikipediaCard({ topic }) {
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    let cancelled = false
    setSummary(null)
    getSummary(topic).then((result) => {
      if (!cancelled) setSummary(result)
    })
    return () => {
      cancelled = true
    }
  }, [topic])

  if (!summary) return null

  return (
    <a
      href={summary.pageUrl}
      target="_blank"
      rel="noreferrer"
      className="reveal flex gap-4 rounded-xl border p-4 transition-colors"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      {summary.thumbnail && (
        <img
          src={summary.thumbnail}
          alt=""
          className="rounded-lg object-cover shrink-0"
          style={{ width: 72, height: 72 }}
          loading="lazy"
        />
      )}
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 font-mono text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
          <BookOpen size={12} />
          Wikipedia
        </div>
        <p className="font-body text-sm line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
          {summary.extract}
        </p>
      </div>
    </a>
  )
}
