// Open Library — book suggestions for the "go deeper" layer.
// Free, keyless.
import { safeFetchJson } from './utils'

export async function getBooks(topic, limit = 2) {
  const data = await safeFetchJson(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(topic)}&limit=${limit}&fields=key,title,author_name,first_publish_year,cover_i`
  )
  const docs = data?.docs
  if (!Array.isArray(docs) || docs.length === 0) return []

  return docs.slice(0, limit).map((doc) => ({
    title: doc.title,
    author: doc.author_name?.[0] ?? 'Unknown author',
    year: doc.first_publish_year ?? null,
    coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
    url: doc.key ? `https://openlibrary.org${doc.key}` : 'https://openlibrary.org',
  }))
}
