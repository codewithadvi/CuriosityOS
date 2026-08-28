import { useEffect, useState } from 'react'
import { getPapers } from '../lib/api/arxiv'

// PRD §2.4 — arXiv papers, surfaced for the more research-flavored
// domains rather than every topic (a paper on "why empires fall"
// isn't useful; one on "what dark matter is" is).
const SCIENCE_DOMAINS = new Set(['natural_science', 'space', 'mathematics', 'body_mind', 'earth_geography'])

export default function ResearchPapers({ topic, domain }) {
  const [papers, setPapers] = useState([])

  useEffect(() => {
    let cancelled = false
    setPapers([])
    if (!SCIENCE_DOMAINS.has(domain)) return
    getPapers(topic, 3).then((result) => {
      if (!cancelled) setPapers(result)
    })
    return () => {
      cancelled = true
    }
  }, [topic, domain])

  if (papers.length === 0) return null

  return (
    <div className="reveal">
      <div className="font-mono text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
        Real research — arXiv
      </div>
      <div className="flex flex-col gap-2">
        {papers.map((paper) => (
          <a
            key={paper.link}
            href={paper.link}
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg border p-3"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
          >
            <div className="font-body text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
              {paper.title}
              {paper.year && (
                <span className="font-mono text-xs ml-2" style={{ color: 'var(--text-muted)' }}>
                  {paper.year}
                </span>
              )}
            </div>
            <p className="font-body text-xs" style={{ color: 'var(--text-secondary)' }}>
              {paper.summary}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}
