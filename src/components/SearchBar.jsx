import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useRabbitHole } from '../context/RabbitHoleProvider'

const EXAMPLES = [
  'how does an AC work',
  'what caused WWI',
  'what is a black hole',
  'how do ants communicate',
  'how inflation works',
  'why the Himalayas exist',
]

const TRY_CHIPS = [
  'how does an AC work',
  'what is a black hole',
  'how inflation works',
  'how the British took over India',
]

export default function SearchBar({ scopedPrefix }) {
  const [query, setQuery] = useState('')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [focused, setFocused] = useState(false)
  const { dive } = useRabbitHole()

  useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % EXAMPLES.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  function submit(topic) {
    const finalQuery = topic ?? query
    if (!finalQuery.trim()) return
    const fullQuery = scopedPrefix ? `${finalQuery} (in the context of ${scopedPrefix})` : finalQuery
    dive(`/topic/${encodeURIComponent(fullQuery)}`)
  }

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="w-full max-w-[700px] relative"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`Try: ${EXAMPLES[placeholderIndex]}`}
          className="font-display w-full rounded-2xl outline-none transition-shadow"
          style={{
            height: 64,
            padding: '0 52px 0 20px',
            background: 'var(--bg-elevated)',
            border: `1.5px solid ${focused ? 'var(--domain-accent)' : 'var(--border)'}`,
            color: 'var(--text-primary)',
            fontSize: '1.1rem',
            boxShadow: focused ? '0 0 0 4px var(--domain-glow)' : 'none',
          }}
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-5 top-1/2 -translate-y-1/2"
          style={{ color: focused ? 'var(--domain-accent)' : 'var(--text-muted)' }}
        >
          <Search size={20} />
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-2">
        {TRY_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => submit(chip)}
            className="font-mono text-xs px-3 py-1.5 rounded-full border"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  )
}
