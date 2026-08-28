import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Volume2, ArrowRight, ExternalLink } from 'lucide-react'
import { getWordInfo } from '../lib/api/dictionary'
import { getRelatedWords } from '../lib/api/datamuse'
import { etymonlineUrl } from '../lib/api/etymonline'

// Free Dictionary API rarely has a real `origin` field (deprecated
// upstream) — this is a best-effort guess from whatever prose it
// does return, just to pick a pill color per DESIGN.md's language
// key (Latin=gold, Sanskrit=saffron, Arabic=teal, Greek=blue,
// Old English=red). Etymonline is the real etymology source.
function detectOrigin(originText) {
  if (!originText) return null
  const t = originText.toLowerCase()
  if (t.includes('latin')) return { name: 'Latin', color: '#D4AF37' }
  if (t.includes('sanskrit')) return { name: 'Sanskrit', color: '#F97316' }
  if (t.includes('arabic')) return { name: 'Arabic', color: '#00D4AA' }
  if (t.includes('greek')) return { name: 'Greek', color: '#3B82F6' }
  if (t.includes('old english') || t.includes('proto-germanic')) return { name: 'Old English', color: '#DC2626' }
  if (t.includes('french')) return { name: 'French', color: '#A78BFA' }
  return null
}

const LANGUAGE_COLORS = {
  Latin: '#D4AF37',
  Greek: '#3B82F6',
  Sanskrit: '#F97316',
  Arabic: '#00D4AA',
  'Old English': '#DC2626',
  French: '#A78BFA',
}

// `seed` — optional root info Groq already generated for this word
// as part of the topic's curated key_terms (see KeyTermsGlossary).
// It's shown immediately, since Free Dictionary's own origin field
// is unreliable; the dictionary fetch below still runs for
// phonetics/audio/definitions, which Groq doesn't provide.
export default function EtymologyPopup({ word, onClose, seed }) {
  const [status, setStatus] = useState('loading') // loading | success | empty
  const [info, setInfo] = useState(null)
  const [related, setRelated] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setInfo(null)
    setRelated([])

    Promise.all([getWordInfo(word), getRelatedWords(word)]).then(([wordInfo, relatedWords]) => {
      if (cancelled) return
      setInfo(wordInfo)
      setRelated(relatedWords)
      setStatus(wordInfo ? 'success' : 'empty')
    })

    return () => {
      cancelled = true
    }
  }, [word])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const origin = seed
    ? { name: seed.root_language, color: LANGUAGE_COLORS[seed.root_language] ?? '#9A98A0' }
    : detectOrigin(info?.origin)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: 'rgba(10, 10, 15, 0.6)' }}
      onClick={onClose}
    >
      <div
        className="popup-spring w-full max-w-lg mx-4 mb-6 rounded-2xl border p-6 relative"
        style={{
          background: '#1A1408',
          borderColor: 'color-mix(in srgb, var(--domain-accent) 40%, transparent)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3 mb-1">
          <span className="font-etymology text-2xl" style={{ color: '#E8E0D0' }}>
            {word}
          </span>
          {origin && (
            <span
              className="font-mono text-xs px-2 py-0.5 rounded-full"
              style={{ background: `${origin.color}22`, color: origin.color }}
            >
              {origin.name}
            </span>
          )}
        </div>

        {seed && (
          <div className="mb-3">
            <p className="font-etymology italic text-base" style={{ color: '#E8E0D0', lineHeight: 1.6 }}>
              From {seed.root_language} "{seed.root_word}" — meaning "{seed.root_meaning}"
            </p>
            <p className="font-body text-sm mt-1.5" style={{ color: '#C9BFA8' }}>
              {seed.example_sentence}
            </p>
          </div>
        )}

        {status === 'loading' && (
          <div className="flex flex-col gap-2 mt-4">
            <div className="skeleton-bar h-4 w-1/2" />
            <div className="skeleton-bar h-4 w-full" />
            <div className="skeleton-bar h-4 w-3/4" />
          </div>
        )}

        {status !== 'loading' && (
          <>
            {info?.phonetic && (
              <div className="flex items-center gap-2 mb-3 font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span>{info.phonetic}</span>
                {info.audio && (
                  <button
                    onClick={() => new Audio(info.audio).play()}
                    aria-label="Play pronunciation"
                    style={{ color: origin?.color ?? 'var(--domain-accent)' }}
                  >
                    <Volume2 size={16} />
                  </button>
                )}
              </div>
            )}

            <div
              className="h-px w-full my-3"
              style={{ background: 'color-mix(in srgb, var(--domain-accent) 25%, transparent)' }}
            />

            {status === 'empty' && !seed && (
              <p className="font-etymology italic" style={{ color: '#C9BFA8' }}>
                No dictionary entry found for this word — but its full story is likely on Etymonline below.
              </p>
            )}

            {info?.origin && !seed && (
              <p className="font-etymology italic mb-3" style={{ color: '#C9BFA8', lineHeight: 1.6 }}>
                "{info.origin}"
              </p>
            )}

            {info?.meanings?.map((m, i) => (
              <p key={i} className="font-body text-sm mb-1.5" style={{ color: '#E8E0D0' }}>
                <span className="font-mono text-xs mr-2" style={{ color: 'var(--text-muted)' }}>
                  {m.partOfSpeech}
                </span>
                {m.definition}
              </p>
            ))}

            {related.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {related.map((w) => (
                  <span
                    key={w}
                    className="font-mono text-xs px-2 py-0.5 rounded-full"
                    style={{ border: '1px solid color-mix(in srgb, var(--domain-accent) 30%, transparent)', color: 'var(--text-secondary)' }}
                  >
                    {w}
                  </span>
                ))}
              </div>
            )}

            <div
              className="h-px w-full my-4"
              style={{ background: 'color-mix(in srgb, var(--domain-accent) 25%, transparent)' }}
            />

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate(`/topic/${encodeURIComponent(word)}`)}
                className="font-mono text-xs px-4 py-2 rounded-full flex items-center gap-1.5"
                style={{ background: 'var(--domain-accent)', color: 'var(--bg-void)' }}
              >
                Explore this word <ArrowRight size={12} />
              </button>
              <a
                href={etymonlineUrl(word)}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs px-4 py-2 rounded-full flex items-center gap-1.5 border"
                style={{ borderColor: 'color-mix(in srgb, var(--domain-accent) 40%, transparent)', color: '#E8E0D0' }}
              >
                See on Etymonline <ExternalLink size={12} />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
