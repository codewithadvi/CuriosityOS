import { highlightTerms } from '../lib/highlightTerms'
import SketchCanvas from './SketchCanvas'

// Hand-drawn "assembly instructions" for a mechanism: wobbly numbered
// panels linked by sketchy arrows, step text laid over the top. Reads
// in every skin because it draws with the live --domain-accent / ink
// tokens resolved by SketchCanvas. Replaces anything chart-shaped.

const ROW = 132
const PAD = 16

export default function MechanismSketch({ steps = [], terms = [], onTermClick }) {
  if (!steps.length) return null
  const h = steps.length * ROW

  const draw = (rc, { w, accent, ink }) => {
    const boxW = w - PAD * 2
    const boxH = ROW - PAD * 1.6
    steps.forEach((_, i) => {
      const y = i * ROW + PAD
      rc.rectangle(PAD, y, boxW, boxH, { roughness: 2.1, bowing: 2, stroke: ink, strokeWidth: 1.4 })
      rc.circle(PAD + 26, y + 26, 34, { roughness: 2.4, fill: accent, fillStyle: 'solid', stroke: accent })
      if (i < steps.length - 1) {
        const ax = PAD + 40
        const tip = y + ROW + PAD - 6
        rc.line(ax, y + boxH, ax, tip, { roughness: 2.6, strokeWidth: 1.6, stroke: accent })
        rc.line(ax, tip, ax - 6, tip - 10, { roughness: 2, stroke: accent })
        rc.line(ax, tip, ax + 6, tip - 10, { roughness: 2, stroke: accent })
      }
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
        How it works
      </div>
      <div className="relative" style={{ height: h }}>
        <SketchCanvas height={h} draw={draw} deps={[steps.length]} />
        <ol className="absolute inset-0 m-0 p-0 list-none">
          {steps.map((step, i) => (
            <li
              key={i}
              className="absolute"
              style={{ top: i * ROW + PAD, left: PAD, right: PAD, height: ROW - PAD * 1.6 }}
            >
              <div className="h-full flex items-center pl-16 pr-4">
                <span
                  className="font-mono text-sm absolute"
                  style={{ left: 22, top: 18, color: 'var(--bg-void)', width: 28, textAlign: 'center' }}
                >
                  {i + 1}
                </span>
                <p className="font-body text-sm" style={{ lineHeight: 1.5 }}>
                  {highlightTerms(step, terms, onTermClick)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
