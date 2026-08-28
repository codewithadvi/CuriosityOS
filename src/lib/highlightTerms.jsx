// Wraps only the curated key_terms from the Groq response (not every
// long word) in a clickable dotted-underline span, so the etymology
// affordance stays tied to words that are actually central to the
// topic rather than firing on every 8-letter word in the text.
function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function highlightTerms(text, terms, onTermClick) {
  if (!terms || terms.length === 0) return text

  const pattern = new RegExp(`\\b(${terms.map(escapeRegExp).join('|')})\\b`, 'gi')
  const parts = text.split(pattern)

  return parts.map((part, i) => {
    const match = terms.find((t) => t.toLowerCase() === part.toLowerCase())
    if (!match) return part
    return (
      <span key={i} className="has-etymology" role="button" tabIndex={0} onClick={() => onTermClick(match)}>
        {part}
      </span>
    )
  })
}
