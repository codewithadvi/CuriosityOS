import { useEffect, useState } from 'react'
import { dailyLineup } from '../lib/digest'
import { explainTopic } from '../lib/groq'
import { getCachedTopic, cacheTopic, daySeed } from '../lib/store'
import { WORD_DECK } from '../data/words'
import { useRabbitHole } from '../context/RabbitHoleProvider'
import Typewriter from './Typewriter'

// The daily front page. One lead story typed out in full, the rest as
// briefs. Deterministic for the day; stories fill in as their
// explanations resolve, cached so tomorrow's revisit is instant.
export default function FrontPage() {
  const { dive } = useRabbitHole()
  const [lineup] = useState(() => dailyLineup(5))
  const [stories, setStories] = useState({}) // slug -> data | 'error'

  useEffect(() => {
    let cancelled = false
    // Serial, not parallel: the free Groq tier has a tokens-per-minute
    // ceiling that five concurrent explanation calls blow straight past.
    ;(async () => {
      for (const { topic, slug } of lineup) {
        if (cancelled) return
        const cached = getCachedTopic(slug)
        if (cached) {
          setStories((s) => ({ ...s, [slug]: cached }))
          continue
        }
        try {
          const data = await explainTopic(topic)
          if (cancelled) return
          cacheTopic(slug, data)
          setStories((s) => ({ ...s, [slug]: data }))
        } catch {
          if (!cancelled) setStories((s) => ({ ...s, [slug]: 'error' }))
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [lineup])

  const [lead, ...briefs] = lineup
  const leadData = stories[lead.slug]
  const wordOfDay = WORD_DECK[Math.floor(daySeed('words')() * WORD_DECK.length)]
  const dateline = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center border-b-2 pb-4 mb-8" style={{ borderColor: 'var(--text-primary)' }}>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>
          The Curiosity Times
        </h1>
        <div className="font-mono text-xs mt-2" style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}>
          {dateline.toUpperCase()} — VOL. I — ONE EDITION DAILY
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <article className="md:col-span-2 md:border-r md:pr-8" style={{ borderColor: 'var(--border)' }}>
          <button onClick={() => dive(`/topic/${encodeURIComponent(lead.topic)}`)} className="text-left">
            <h2 className="font-display" style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, lineHeight: 1.1 }}>
              {lead.topic}
            </h2>
          </button>
          {leadData && leadData !== 'error' ? (
            <div className="mt-3 flex flex-col gap-3">
              <Typewriter
                text={leadData.hook}
                className="font-body"
                style={{ fontSize: 'var(--text-lg)', fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.5 }}
              />
              <p className="font-body" style={{ lineHeight: 'var(--leading-read)', columnCount: 1 }}>
                {leadData.spark}
              </p>
              <button
                onClick={() => dive(`/topic/${encodeURIComponent(lead.topic)}`)}
                className="font-mono text-xs self-start"
                style={{ color: 'var(--domain-accent)' }}
              >
                CONTINUE READING →
              </button>
            </div>
          ) : (
            <p className="font-mono text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
              {leadData === 'error' ? 'Story unavailable today.' : 'Setting type…'}
            </p>
          )}
        </article>

        <div className="flex flex-col gap-6">
          <div className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <div className="font-mono text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>WORD OF THE DAY</div>
            <button onClick={() => dive('/words')} className="font-display text-left" style={{ fontSize: 'var(--text-xl)' }}>
              {wordOfDay}
            </button>
          </div>
          {briefs.map((b) => {
            const d = stories[b.slug]
            return (
              <article key={b.slug} className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
                <button onClick={() => dive(`/topic/${encodeURIComponent(b.topic)}`)} className="text-left">
                  <h3 className="font-display" style={{ fontSize: 'var(--text-lg)', fontWeight: 600, lineHeight: 1.15 }}>
                    {b.topic}
                  </h3>
                </button>
                <p className="font-body text-sm mt-1" style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {d && d !== 'error' ? d.hook : d === 'error' ? '—' : '…'}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
