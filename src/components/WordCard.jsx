import { useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { buildWordCard } from '../lib/vocab'

// One word, fully explained in place: what it means, how to use it in a
// sentence, and where it comes from. No "see more" links, no wall of
// lookalike words — just the three things worth knowing.
export default function WordCard({ word }) {
  const [card, setCard] = useState(null)
  const [status, setStatus] = useState('loading')
  const audioRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    buildWordCard(word)
      .then((c) => {
        if (cancelled) return
        setCard(c)
        setStatus('ok')
      })
      .catch(() => !cancelled && setStatus('error'))
    return () => {
      cancelled = true
    }
  }, [word])

  if (status === 'loading') {
    return <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Tracing the root…</div>
  }
  if (status === 'error' || !card) {
    return <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Could not load this word.</div>
  }

  const meaning = card.oneLine || card.meanings[0]?.definition
  const homophones = card.homophones.slice(0, 3)

  return (
    <div
      className="flex flex-col gap-7 border p-7"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: 'var(--skin-radius)' }}
    >
      {/* headword + pronunciation */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <h2 className="font-display" style={{ fontSize: 'var(--text-3xl)', lineHeight: 1 }}>{card.word}</h2>
        {card.phonetic && (
          <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>{card.phonetic}</span>
        )}
        {card.audio && (
          <button onClick={() => audioRef.current?.play()} aria-label="Play pronunciation" style={{ color: 'var(--domain-accent)' }}>
            <Volume2 size={18} />
            <audio ref={audioRef} src={card.audio} preload="none" />
          </button>
        )}
      </div>

      {/* MEANING */}
      {meaning && (
        <Block label="Meaning">
          <p className="font-body" style={{ fontSize: 'var(--text-lg)', lineHeight: 1.55 }}>{meaning}</p>
          {card.meanings.length > 0 && card.oneLine && (
            <p className="font-body text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{card.meanings[0].partOfSpeech} </span>
              {card.meanings[0].definition}
            </p>
          )}
        </Block>
      )}

      {/* IN A SENTENCE */}
      {card.usedWell && (
        <Block label="In a sentence">
          <p className="font-body italic" style={{ fontSize: 'var(--text-lg)', lineHeight: 1.6, borderLeft: '2px solid var(--domain-accent)', paddingLeft: 14 }}>
            {card.usedWell}
          </p>
        </Block>
      )}

      {/* ORIGIN */}
      {(card.rootWord || card.story) && (
        <Block label="Where it comes from">
          {card.rootWord && (
            <p className="font-body" style={{ lineHeight: 1.6 }}>
              <span style={{ color: 'var(--domain-accent)' }}>{card.rootLanguage} </span>
              <span className="font-etymology" style={{ fontSize: '1.2em' }}>{card.rootWord}</span>
              {card.rootMeaning && <span style={{ color: 'var(--text-secondary)' }}> — literally “{card.rootMeaning}”</span>}
            </p>
          )}
          {card.story && (
            <p className="font-body text-sm mt-2" style={{ lineHeight: 1.7, color: 'var(--text-secondary)' }}>{card.story}</p>
          )}
        </Block>
      )}

      {/* MEMORY HOOK */}
      {card.mnemonic && (
        <div className="p-4" style={{ background: 'var(--domain-glow)', borderRadius: 'var(--skin-radius)' }}>
          <div className="font-mono text-xs mb-1" style={{ color: 'var(--domain-accent)' }}>Remember it</div>
          <p className="font-body text-sm" style={{ lineHeight: 1.6 }}>{card.mnemonic}</p>
        </div>
      )}

      {/* a small, honest note about true homophones only */}
      {homophones.length > 0 && (
        <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
          Sounds identical to{' '}
          {homophones.map((h, i) => (
            <span key={h}>
              <span style={{ color: 'var(--domain-accent)' }}>{h}</span>
              {i < homophones.length - 1 ? ', ' : ''}
            </span>
          ))}
          .
        </p>
      )}
    </div>
  )
}

function Block({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-wide)' }}>
        {label.toUpperCase()}
      </div>
      {children}
    </div>
  )
}
