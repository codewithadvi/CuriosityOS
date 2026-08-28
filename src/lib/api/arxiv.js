// arXiv — real research papers for science-flavored topics. Free,
// keyless, but returns Atom XML instead of JSON so this parses it
// by hand with DOMParser.
import { safeFetchText } from './utils'

export async function getPapers(topic, limit = 3) {
  const query = `all:${topic}`
  const xml = await safeFetchText(
    `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(query)}&start=0&max_results=${limit}`
  )
  if (!xml) return []

  let doc
  try {
    doc = new DOMParser().parseFromString(xml, 'application/xml')
    if (doc.querySelector('parsererror')) return []
  } catch {
    return []
  }

  const entries = Array.from(doc.querySelectorAll('entry')).slice(0, limit)
  return entries
    .map((entry) => {
      const title = entry.querySelector('title')?.textContent?.trim().replace(/\s+/g, ' ') ?? null
      const summary = entry.querySelector('summary')?.textContent?.trim().replace(/\s+/g, ' ') ?? ''
      const link = entry.querySelector('id')?.textContent?.trim() ?? null
      const published = entry.querySelector('published')?.textContent?.slice(0, 4) ?? null
      if (!title || !link) return null
      return {
        title,
        summary: summary.length > 220 ? `${summary.slice(0, 220)}…` : summary,
        link,
        year: published,
      }
    })
    .filter(Boolean)
}
