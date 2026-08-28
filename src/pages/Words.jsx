import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { WORD_DECK } from '../data/words'
import { daySeed } from '../lib/store'
import WordCard from '../components/WordCard'

// The vocabulary room. One word at a time, fully explained. The deck
// is tucked away — you are not meant to scan a hundred words, you are
// meant to learn one.
export default function Words() {
  const wordOfDay = WORD_DECK[Math.floor(daySeed('words')() * WORD_DECK.length)]
  const [active, setActive] = useState(wordOfDay)

  const another = () => {
    let next = active
    while (next === active) next = WORD_DECK[Math.floor(Math.random() * WORD_DECK.length)]
    setActive(next)
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 relative z-10 flex flex-col gap-6">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}>
        {active === wordOfDay ? 'WORD OF THE DAY' : 'WORD'}
      </div>

      <WordCard key={active} word={active} />

      <button
        onClick={another}
        className="self-start font-mono text-xs px-4 py-2 rounded-full border flex items-center gap-2 transition-colors"
        style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
      >
        <Shuffle size={13} /> SHOW ME ANOTHER
      </button>

      <details className="mt-4">
        <summary className="font-mono text-xs cursor-pointer" style={{ color: 'var(--text-muted)' }}>
          Browse the full deck
        </summary>
        <div className="flex flex-wrap gap-2 mt-3">
          {WORD_DECK.map((w) => (
            <button
              key={w}
              onClick={() => setActive(w)}
              className="font-mono text-xs px-3 py-1.5 rounded-full border transition-colors"
              style={{
                borderColor: w === active ? 'var(--domain-accent)' : 'var(--border)',
                color: w === active ? 'var(--domain-accent)' : 'var(--text-muted)',
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}
