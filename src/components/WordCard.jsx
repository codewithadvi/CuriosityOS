import { useEffect, useRef, useState } from 'react'
import { Volume2, ExternalLink } from 'lucide-react'
import { buildWordCard } from '../lib/vocab'
import SketchCanvas from './SketchCanvas'

// The turn-of-vocabulary card. Etymology up top, then the fun rows:
// root siblings drawn as a hand-sketched tree, homophones you confuse
// it with, a mnemonic, an elegant usage line.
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

  const drawTree = (rc, { w, accent, ink }) => {
    const sibs = card.siblings.slice(0, 5)
    if (!sibs.length) return
    const rootX = w / 2
    rc.circle(rootX, 34, 44, { roughness: 2.3, fill: accent, fillStyle: 'solid', stroke: accent })
    const gap = w / (sibs.length + 1)
    sibs.forEach((_, i) => {
      const x = gap * (i + 1)
      rc.line(rootX, 56, x, 120, { roughness: 2.4, stroke: ink, strokeWidth: 1.3 })
      rc.circle(x, 140, 12, { roughness: 2.2, fill: accent, fillStyle: 'solid', stroke: accent })
    })
  }

  return (
    <div
      className="flex flex-col gap-6 rounded-2xl border p-6"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: 'var(--skin-radius)' }}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h2 className="font-display" style={{ fontSize: 'var(--text-3xl)' }}>{card.word}</h2>
          {card.phonetic && (
            <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>{card.phonetic}</span>
          )}
          {card.audio && (
            <button
              onClick={() => audioRef.current?.play()}
              aria-label="Play pronunciation"
              style={{ color: 'var(--domain-accent)' }}
            >
              <Volume2 size={18} />
              <audio ref={audioRef} src={card.audio} preload="none" />
            </button>
          )}
        </div>
        {card.oneLine && (
          <p className="font-body italic" style={{ color: 'var(--text-secondary)' }}>{card.oneLine}</p>
        )}
      </div>

      {(card.rootWord || card.story) && (
        <div className="flex flex-col gap-2">
          <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>Origin</div>
          {card.rootWord && (
            <p className="font-body text-sm">
              <span style={{ color: 'var(--domain-accent)' }}>{card.rootLanguage} </span>
              <span className="font-etymology" style={{ fontSize: '1.15em' }}>{card.rootWord}</span>
              {card.rootMeaning && <span style={{ color: 'var(--text-secondary)' }}> — “{card.rootMeaning}”</span>}
            </p>
          )}
          {card.story && (
            <p className="font-body text-sm" style={{ lineHeight: 1.7 }}>{card.story}</p>
          )}
        </div>
      )}

      {card.siblings.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>Grown from the same root</div>
          <SketchCanvas height={170} draw={drawTree} deps={[card.word]} />
          <div className="flex flex-col gap-1">
            {card.siblings.map((s) => (
              <div key={s.word} className="font-body text-sm">
                <span style={{ color: 'var(--domain-accent)' }}>{s.word}</span>
                <span style={{ color: 'var(--text-secondary)' }}> — {s.gloss}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(card.homophones.length > 0 || card.nearHomophones.length > 0) && (
        <div className="flex flex-col gap-2">
          <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>Easily confused with</div>
          <div className="flex flex-wrap gap-2">
            {card.homophones.map((h) => (
              <span key={h} className="font-mono text-xs px-2 py-1 rounded" style={{ background: 'var(--domain-glow)', color: 'var(--domain-accent)' }}>{h}</span>
            ))}
            {card.nearHomophones.map((h) => (
              <span key={h} className="font-mono text-xs px-2 py-1 rounded border" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>{h}</span>
            ))}
          </div>
        </div>
      )}

      {card.meanings.length > 0 && (
        <div className="flex flex-col gap-1">
          <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>In plain use</div>
          {card.meanings.map((m, i) => (
            <p key={i} className="font-body text-sm">
              <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{m.partOfSpeech} </span>
              {m.definition}
            </p>
          ))}
        </div>
      )}

      {card.mnemonic && (
        <div className="rounded-xl p-4" style={{ background: 'var(--domain-glow)', borderRadius: 'var(--skin-radius)' }}>
          <div className="font-mono text-xs mb-1" style={{ color: 'var(--domain-accent)' }}>Never forget it</div>
          <p className="font-body text-sm">{card.mnemonic}</p>
        </div>
      )}

      {card.usedWell && (
        <p className="font-body italic text-sm" style={{ color: 'var(--text-secondary)', borderLeft: '2px solid var(--domain-accent)', paddingLeft: 12 }}>
          {card.usedWell}
        </p>
      )}

      <a
        href={card.etymonline}
        target="_blank"
        rel="noreferrer"
        className="font-mono text-xs flex items-center gap-1.5 self-start"
        style={{ color: 'var(--text-muted)' }}
      >
        Full etymology on Etymonline <ExternalLink size={12} />
      </a>
    </div>
  )
}
