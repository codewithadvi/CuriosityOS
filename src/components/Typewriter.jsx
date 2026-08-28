import { useEffect, useRef, useState } from 'react'

// Types text out character by character. Click anywhere on it to skip
// to the full string. Respects prefers-reduced-motion (renders whole).
export default function Typewriter({ text = '', speed = 22, className, style, as: Tag = 'p' }) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduced ? text.length : 0)
  const ref = useRef()

  useEffect(() => {
    if (reduced) {
      setN(text.length)
      return
    }
    setN(0)
    let i = 0
    const id = setInterval(() => {
      i += 1
      setN(i)
      if (i >= text.length) clearInterval(id)
    }, speed)
    ref.current = id
    return () => clearInterval(id)
  }, [text, speed, reduced])

  return (
    <Tag
      className={className}
      style={{ ...style, cursor: n < text.length ? 'pointer' : 'inherit' }}
      onClick={() => {
        clearInterval(ref.current)
        setN(text.length)
      }}
    >
      {text.slice(0, n)}
      {n < text.length && <span style={{ opacity: 0.4 }}>|</span>}
    </Tag>
  )
}
