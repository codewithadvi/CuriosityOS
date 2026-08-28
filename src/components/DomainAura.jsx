// The Domain Aura — DESIGN.md "The Single Signature Element".
// A large, barely-visible radial bloom that breathes the active
// domain's color from a fixed corner of the viewport.

const POSITION_BY_SLUG = {
  space: { top: '-10%', right: '-10%' },
  history: { bottom: '-15%', left: '-10%' },
  living_world: { bottom: '-10%', right: '10%' },
  economics: { top: '-10%', left: '20%' },
  language: { top: '10%', right: '-15%' },
  mathematics: { bottom: '-10%', left: '-5%' },
  how_things_work: { top: '-15%', left: '-10%' },
  body_mind: { bottom: '-15%', right: '-10%' },
}

const DEFAULT_POSITION = { top: '-10%', right: '-10%' }

export default function DomainAura({ glow, slug }) {
  const position = POSITION_BY_SLUG[slug] ?? DEFAULT_POSITION

  return (
    <div
      className="aura-shift"
      style={{
        position: 'fixed',
        width: 800,
        height: 800,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
        pointerEvents: 'none',
        zIndex: 0,
        ...position,
      }}
    />
  )
}
