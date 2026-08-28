// YouTube Data API v3 — video thumbnail + ID to embed directly.
// Free tier: 10,000 units/day. Needs VITE_YOUTUBE_API_KEY.
import { hasYouTubeKey, YOUTUBE_API_KEY } from '../apiKeys'
import { safeFetchJson } from './utils'

export async function searchVideo(query) {
  if (!hasYouTubeKey || !query) return null

  const params = new URLSearchParams({
    part: 'snippet',
    q: query,
    type: 'video',
    maxResults: '1',
    key: YOUTUBE_API_KEY,
  })
  const data = await safeFetchJson(`https://www.googleapis.com/youtube/v3/search?${params}`)
  const item = data?.items?.[0]
  if (!item?.id?.videoId) return null

  return {
    videoId: item.id.videoId,
    title: item.snippet?.title ?? query,
    thumbnail: item.snippet?.thumbnails?.medium?.url ?? null,
  }
}
