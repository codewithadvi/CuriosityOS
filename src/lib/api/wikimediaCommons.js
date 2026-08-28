// Wikimedia Commons — real photos/illustrations for a topic. Free,
// keyless, no rate-limit headaches (unlike Unsplash's 50 req/hour).
// This is what actually makes the app visual today, independent of
// whether an Unsplash key is configured.
import { safeFetchJson } from './utils'

export async function getImages(topic, limit = 6) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6', // File: namespace
    gsrsearch: topic,
    gsrlimit: String(limit),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '600',
    format: 'json',
    origin: '*',
  })

  const data = await safeFetchJson(`https://commons.wikimedia.org/w/api.php?${params}`)
  const pages = data?.query?.pages
  if (!pages) return []

  return Object.values(pages)
    .map((page) => {
      const info = page.imageinfo?.[0]
      if (!info?.thumburl && !info?.url) return null
      const mime = info.mime ?? ''
      if (!mime.startsWith('image/') || mime.includes('svg')) return null
      return {
        url: info.thumburl ?? info.url,
        pageUrl: info.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        title: page.title.replace(/^File:/, '').replace(/\.[a-zA-Z]+$/, ''),
      }
    })
    .filter(Boolean)
    .slice(0, limit)
}
