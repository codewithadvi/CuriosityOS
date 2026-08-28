import { useEffect, useRef, useState, useCallback } from 'react'
import { geoOrthographic, geoPath, geoContains } from 'd3-geo'
import { feature } from 'topojson-client'
import topo from 'world-atlas/countries-110m.json'
import { explainPlace } from '../lib/groq'
import { markCountry, cacheTopic, getCachedTopic } from '../lib/store'
import { useStore } from '../lib/useStore'

const LAND = feature(topo, topo.objects.countries)
const SIZE = 560

// A spinnable world. Drag to turn it, let go and it drifts. Click a
// country and it tells you about that place. Visited countries stay lit.
export default function Globe() {
  const canvasRef = useRef(null)
  const rot = useRef([0, -15])
  const spin = useRef(true)
  const drag = useRef(null)
  const [place, setPlace] = useState(null) // { status, data, name }
  const visited = useStore((s) => s.visitedCountries)
  const visitedRef = useRef(visited)
  visitedRef.current = visited

  const projection = useRef(geoOrthographic().scale(SIZE / 2 - 6).translate([SIZE / 2, SIZE / 2]))

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = SIZE * dpr
    canvas.height = SIZE * dpr
    ctx.scale(dpr, dpr)
    const path = geoPath(projection.current, ctx)
    let raf

    const css = (v, fb) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || fb
    const render = () => {
      projection.current.rotate(rot.current)
      ctx.clearRect(0, 0, SIZE, SIZE)

      ctx.beginPath()
      path({ type: 'Sphere' })
      ctx.fillStyle = css('--bg-elevated', '#1a1a24')
      ctx.fill()
      ctx.strokeStyle = css('--border', '#2a2832')
      ctx.stroke()

      const accent = css('--brand-accent', '#6c63ff')
      const line = css('--text-muted', '#4a4852')
      LAND.features.forEach((f) => {
        ctx.beginPath()
        path(f)
        ctx.fillStyle = visitedRef.current.includes(String(f.id)) ? accent : css('--bg-surface', '#111118')
        ctx.fill()
        ctx.strokeStyle = line
        ctx.lineWidth = 0.4
        ctx.stroke()
      })

      if (spin.current) rot.current = [rot.current[0] + 0.18, rot.current[1]]
      raf = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(raf)
  }, [])

  const pick = useCallback((clientX, clientY) => {
    const canvas = canvasRef.current
    const r = canvas.getBoundingClientRect()
    const p = projection.current.invert([clientX - r.left, clientY - r.top])
    if (!p) return
    const hit = LAND.features.find((f) => geoContains(f, p))
    if (!hit) return
    const name = hit.properties?.name ?? 'this place'
    markCountry(String(hit.id))
    setPlace({ status: 'loading', name })
    const slug = `place:${name.toLowerCase()}`
    const cached = getCachedTopic(slug)
    if (cached) {
      setPlace({ status: 'ok', name, data: cached })
      return
    }
    explainPlace(name)
      .then((data) => {
        cacheTopic(slug, data)
        setPlace({ status: 'ok', name, data })
      })
      .catch(() => setPlace({ status: 'error', name }))
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 relative z-10 flex flex-col lg:flex-row gap-8 items-start">
      <div className="flex flex-col items-center gap-3">
        <canvas
          ref={canvasRef}
          style={{ width: SIZE, maxWidth: '100%', height: 'auto', cursor: 'grab', touchAction: 'none' }}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, y: e.clientY, r: [...rot.current], moved: false }
            spin.current = false
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (!drag.current) return
            const dx = e.clientX - drag.current.x
            const dy = e.clientY - drag.current.y
            if (Math.abs(dx) + Math.abs(dy) > 3) drag.current.moved = true
            rot.current = [drag.current.r[0] + dx * 0.4, Math.max(-90, Math.min(90, drag.current.r[1] - dy * 0.4))]
          }}
          onPointerUp={(e) => {
            const d = drag.current
            drag.current = null
            if (d && !d.moved) pick(e.clientX, e.clientY)
          }}
        />
        <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          drag to turn · click a country · {visited.length} visited
        </div>
      </div>

      <div className="flex-1 w-full">
        {!place && (
          <p className="font-body italic" style={{ color: 'var(--text-secondary)' }}>
            Pick anywhere on Earth. It will tell you how the land shaped the people, one chapter of its history, and what would strike you if you stood there.
          </p>
        )}
        {place?.status === 'loading' && (
          <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Reading {place.name}…</div>
        )}
        {place?.status === 'error' && (
          <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>Could not read {place.name}.</div>
        )}
        {place?.status === 'ok' && <PlacePanel data={place.data} />}
      </div>
    </div>
  )
}

function PlacePanel({ data }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display" style={{ fontSize: 'var(--text-3xl)' }}>{data.name}</h2>
      <p className="hook-line">{data.hook}</p>
      <Section label="Shaped by the land" text={data.shaped_by_land} />
      <Section label="One era" text={data.one_era} />
      {Array.isArray(data.fun_facts) && (
        <div className="flex flex-col gap-1">
          <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>Did you know</div>
          {data.fun_facts.map((f, i) => (
            <p key={i} className="font-body text-sm">— {f}</p>
          ))}
        </div>
      )}
      <Section label="If you stood there" text={data.if_you_visited} />
      <Section label="In its region" text={data.neighbours_note} />
    </div>
  )
}

function Section({ label, text }) {
  if (!text) return null
  return (
    <div className="flex flex-col gap-1">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>{label}</div>
      <p className="font-body text-sm" style={{ lineHeight: 1.7 }}>{text}</p>
    </div>
  )
}
