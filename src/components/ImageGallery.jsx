import { useEffect, useState } from 'react'
import { getImages } from '../lib/api/wikimediaCommons'

// Real photos from Wikimedia Commons — keyless, works today. This is
// the thing that makes Deep Dive visibly, not just textually, richer
// than Understand.
export default function ImageGallery({ topic }) {
  const [images, setImages] = useState([])

  useEffect(() => {
    let cancelled = false
    setImages([])
    getImages(topic, 4).then((result) => {
      if (!cancelled) setImages(result)
    })
    return () => {
      cancelled = true
    }
  }, [topic])

  if (images.length === 0) return null

  return (
    <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-2">
      {images.map((img) => (
        <a
          key={img.url}
          href={img.pageUrl}
          target="_blank"
          rel="noreferrer"
          className="block rounded-lg overflow-hidden"
          style={{ aspectRatio: '1 / 1' }}
        >
          <img src={img.url} alt={img.title} className="w-full h-full object-cover" loading="lazy" />
        </a>
      ))}
    </div>
  )
}
