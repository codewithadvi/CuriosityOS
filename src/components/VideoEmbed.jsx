import { useEffect, useState } from 'react'
import { hasYouTubeKey } from '../lib/apiKeys'
import { searchVideo } from '../lib/api/youtube'

// Only renders when VITE_YOUTUBE_API_KEY is set and a match is
// found — otherwise the plain YouTube search link in ResourceLinks
// already covers this, per PRD §4.4's graceful-fallback rule.
export default function VideoEmbed({ query }) {
  const [video, setVideo] = useState(null)

  useEffect(() => {
    let cancelled = false
    setVideo(null)
    if (!hasYouTubeKey) return
    searchVideo(query).then((result) => {
      if (!cancelled) setVideo(result)
    })
    return () => {
      cancelled = true
    }
  }, [query])

  if (!video) return null

  return (
    <div className="reveal rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
      <div style={{ position: 'relative', paddingTop: '56.25%' }}>
        <iframe
          src={`https://www.youtube.com/embed/${video.videoId}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </div>
    </div>
  )
}
