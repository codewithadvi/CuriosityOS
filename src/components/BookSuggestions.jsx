import { useEffect, useState } from 'react'
import { getBooks } from '../lib/api/openlibrary'

export default function BookSuggestions({ topic }) {
  const [books, setBooks] = useState([])

  useEffect(() => {
    let cancelled = false
    setBooks([])
    getBooks(topic, 2).then((result) => {
      if (!cancelled) setBooks(result)
    })
    return () => {
      cancelled = true
    }
  }, [topic])

  if (books.length === 0) return null

  return (
    <div className="reveal">
      <div className="font-mono text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
        Go deeper — books
      </div>
      <div className="flex flex-col gap-2">
        {books.map((book) => (
          <a
            key={book.url}
            href={book.url}
            target="_blank"
            rel="noreferrer"
            className="flex gap-3 rounded-lg border p-3 items-center"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
          >
            {book.coverUrl ? (
              <img src={book.coverUrl} alt="" className="rounded" style={{ width: 36, height: 52, objectFit: 'cover' }} loading="lazy" />
            ) : (
              <div className="rounded shrink-0" style={{ width: 36, height: 52, background: 'var(--bg-elevated)' }} />
            )}
            <div className="min-w-0">
              <div className="font-body text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                {book.title}
              </div>
              <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {book.author}
                {book.year ? ` · ${book.year}` : ''}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
