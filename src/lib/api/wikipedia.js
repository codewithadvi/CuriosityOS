// Wikipedia REST — summary + thumbnail for a topic card preview.
// Free, keyless.
import { safeFetchJson } from './utils'

export async function getSummary(topic) {
  const data = await safeFetchJson(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic.trim())}`
  )
  if (!data || data.type === 'disambiguation' || !data.extract) return null

  return {
    title: data.title,
    extract: data.extract,
    thumbnail: data.thumbnail?.source ?? null,
    pageUrl: data.content_urls?.desktop?.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(data.title)}`,
  }
}
