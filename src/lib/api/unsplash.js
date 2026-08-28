// Unsplash — header image per topic card. Free tier: 50 req/hour.
// Needs VITE_UNSPLASH_ACCESS_KEY. Unsplash's API guidelines require
// crediting the photographer, so callers must show `credit`.
import { hasUnsplashKey, UNSPLASH_ACCESS_KEY } from '../apiKeys'
import { safeFetchJson } from './utils'

export async function getHeaderImage(topic) {
  if (!hasUnsplashKey || !topic) return null

  const params = new URLSearchParams({
    query: topic,
    per_page: '1',
    orientation: 'landscape',
  })
  const data = await safeFetchJson(`https://api.unsplash.com/search/photos?${params}`, {
    headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` },
  })
  const photo = data?.results?.[0]
  if (!photo) return null

  return {
    url: photo.urls?.regular ?? photo.urls?.small,
    alt: photo.alt_description ?? topic,
    credit: photo.user?.name ?? 'Unsplash',
    creditLink: photo.user?.links?.html ?? 'https://unsplash.com',
  }
}
