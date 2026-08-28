import { useState } from 'react'
import { WORD_DECK } from '../data/words'
import { daySeed } from '../lib/store'
import { useStore } from '../lib/useStore'
import WordCard from '../components/WordCard'

// The vocabulary room. Word of the day sits open on top; the deck and
// everything you have already turned over sit below.
export default function Words() {
  const seenWords = useStore((s) => s.words)
  const wordOfDay = WORD_DECK[Math.floor(daySeed('words')() * WORD_DECK.length)]
  const [active, setActive] = useState(wordOfDay)

  const opened = new Set(seenWords.map((w) => w.word))

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 relative z-10 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}>
          {active === wordOfDay ? 'WORD OF THE DAY' : 'WORD'}
        </div>
        <WordCard key={active} word={active} />
      </div>

      <div className="flex flex-col gap-3">
        <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>The deck</div>
        <div className="flex flex-wrap gap-2">
          {WORD_DECK.map((w) => (
            <button
              key={w}
              onClick={() => setActive(w)}
              className="font-mono text-xs px-3 py-1.5 rounded-full border transition-colors"
              style={{
                borderColor: w === active ? 'var(--domain-accent)' : 'var(--border)',
                color: w === active ? 'var(--domain-accent)' : opened.has(w) ? 'var(--text-primary)' : 'var(--text-muted)',
                background: opened.has(w) ? 'var(--bg-elevated)' : 'transparent',
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
