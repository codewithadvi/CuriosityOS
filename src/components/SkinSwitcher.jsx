import { SKINS, useSkin } from '../context/SkinProvider'

// Compact world-picker for the header. Cycles skin tokens live.
export default function SkinSwitcher() {
  const { skin, setSkin } = useSkin()

  return (
    <div className="flex items-center gap-1">
      {SKINS.map((s) => (
        <button
          key={s.id}
          onClick={() => setSkin(s.id)}
          title={`${s.name} — ${s.blurb}`}
          className="font-mono text-xs px-2 py-1 rounded transition-opacity"
          style={{
            color: 'var(--text-secondary)',
            opacity: skin === s.id ? 1 : 0.4,
            borderBottom: skin === s.id ? '1.5px solid var(--brand-accent)' : '1.5px solid transparent',
          }}
        >
          {s.name}
        </button>
      ))}
    </div>
  )
}
