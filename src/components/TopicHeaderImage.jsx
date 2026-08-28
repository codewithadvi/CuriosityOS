import { useEffect, useState } from 'react'
import { hasUnsplashKey } from '../lib/apiKeys'
import { getHeaderImage } from '../lib/api/unsplash'
import { getImages } from '../lib/api/wikimediaCommons'

// Header image: try Unsplash first (if a key is configured — nicer
// stock photography), then Wikimedia Commons (always free, keyless,
// works today with no setup), then a domain-colored gradient as the
// last resort per PRD §4.4 — never a broken image icon.
export default function TopicHeaderImage({ topic }) {
  const [image, setImage] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    setImage(null)
    setStatus('loading')

    async function load() {
      if (hasUnsplashKey) {
        const unsplash = await getHeaderImage(topic)
        if (cancelled) return
        if (unsplash) {
          setImage({ url: unsplash.url, credit: `${unsplash.credit} / Unsplash`, creditLink: unsplash.creditLink })
          setStatus('done')
          return
        }
      }

      const commons = await getImages(topic, 1)
      if (cancelled) return
      if (commons[0]) {
        setImage({ url: commons[0].url, credit: 'Wikimedia Commons', creditLink: commons[0].pageUrl })
      }
      setStatus('done')
    }

    load()
    return () => {
      cancelled = true
    }
  }, [topic])

  if (status !== 'done' || !image) {
    return (
      <div
        className="reveal w-full rounded-2xl"
        style={{ height: 180, background: 'radial-gradient(circle at 30% 30%, var(--domain-glow), var(--bg-surface) 80%)' }}
      />
    )
  }

  return (
    <div className="reveal w-full rounded-2xl overflow-hidden relative" style={{ height: 180 }}>
      <img src={image.url} alt={topic} className="w-full h-full object-cover" loading="lazy" />
      <a
        href={image.creditLink}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-2 right-2 font-mono text-xs px-2 py-1 rounded"
        style={{ background: 'rgba(10,10,15,0.6)', color: '#F0EEE8' }}
      >
        Photo: {image.credit}
      </a>
    </div>
  )
}
