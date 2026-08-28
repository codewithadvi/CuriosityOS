import { useMemo } from 'react'
import { DOMAIN_BY_SLUG } from '../data/domains'

// The full-viewport world behind a page. Picks the domain's theme
// class (driving styles/atmospheres.css) and scatters matching
// particles. Drop one of these as the first child of any domain-owned
// page; keep real content at z-index 10 or above.

const PARTICLE = {
  space: { kind: 'star', count: 90 },
  natural_science: { kind: 'bubble', count: 30 },
  living_world: { kind: 'spore', count: 40 },
  earth_geography: { kind: 'dust', count: 30 },
  history: { kind: 'ember', count: 45 },
  economics: { kind: 'dust', count: 20 },
  politics: { kind: 'star', count: 40 },
  language: { kind: 'dust', count: 24 },
  culture_ideas: { kind: 'spore', count: 30 },
  mathematics: { kind: 'star', count: 50 },
  body_mind: { kind: 'ember', count: 30 },
  how_things_work: { kind: 'dust', count: 24 },
}

export default function AtmosphereLayer({ domain }) {
  const conf = PARTICLE[domain] ?? { kind: 'star', count: 40 }
  const themeClass = DOMAIN_BY_SLUG[domain]?.themeClass ?? ''

  const bits = useMemo(
    () =>
      Array.from({ length: conf.count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: Math.random() * 8,
        dur: 4 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 40,
      })),
    [domain],
  )

  return (
    <div className={`atmo ${themeClass}`} aria-hidden>
      {bits.map((b, i) => (
        <span
          key={i}
          className={`particle particle-${conf.kind}`}
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: b.size,
            height: b.size,
            '--delay': `${b.delay}s`,
            '--dur': `${b.dur}s`,
            '--drift': `${b.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
