import { PlayCircle, Newspaper, BookOpen, ArrowUpRight } from 'lucide-react'

export default function ResourceLinks({ searchQueries, topic }) {
  const links = [
    {
      label: 'Watch',
      sub: 'Search YouTube',
      icon: PlayCircle,
      href: `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQueries?.youtube ?? topic)}`,
    },
    {
      label: 'Read',
      sub: 'Find an article',
      icon: Newspaper,
      href: `https://www.google.com/search?q=${encodeURIComponent(searchQueries?.article ?? topic)}`,
    },
    {
      label: 'Reference',
      sub: 'Wikipedia',
      icon: BookOpen,
      href: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(topic)}`,
    },
  ]

  return (
    <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-3">
      {links.map(({ label, sub, icon: Icon, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl border p-4 transition-colors"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
        >
          <Icon size={22} style={{ color: 'var(--domain-accent)' }} />
          <div className="min-w-0 flex-1">
            <div className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>
              {label}
            </div>
            <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              {sub}
            </div>
          </div>
          <ArrowUpRight size={16} style={{ color: 'var(--text-muted)' }} />
        </a>
      ))}
    </div>
  )
}
