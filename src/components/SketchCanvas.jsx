import { useRef, useEffect } from 'react'
import rough from 'roughjs/bundled/rough.esm.js'

// Thin wrapper around rough.js. Gives the draw callback a rough canvas
// instance plus width/height; redraws on resize and when `deps` change.
// Everything hand-drawn in the app goes through here so the wobble,
// fill style and colour sourcing stay consistent.
export default function SketchCanvas({ height = 220, draw, deps = [], style }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const render = () => {
      const w = wrap.clientWidth
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = height * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = height + 'px'
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, height)
      const accent =
        getComputedStyle(wrap).getPropertyValue('--domain-accent').trim() ||
        getComputedStyle(wrap).getPropertyValue('--brand-accent').trim() ||
        '#6c63ff'
      const ink = getComputedStyle(wrap).getPropertyValue('--text-primary').trim() || '#111'
      draw(rough.canvas(canvas), { w, h: height, ctx, accent, ink })
    }

    render()
    const ro = new ResizeObserver(render)
    ro.observe(wrap)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [height, ...deps])

  return (
    <div ref={wrapRef} style={{ width: '100%', ...style }}>
      <canvas ref={canvasRef} />
    </div>
  )
}
