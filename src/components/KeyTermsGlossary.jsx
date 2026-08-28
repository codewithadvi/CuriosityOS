// The Vocabulary Improver — curated key terms (3-5, picked by Groq
// as genuinely central to the topic) shown with their real root
// language/word/meaning and a fresh example sentence. Click a card
// to open the full EtymologyPopup for phonetics/audio/related words.
const LANGUAGE_COLORS = {
  Latin: '#D4AF37',
  Greek: '#3B82F6',
  Sanskrit: '#F97316',
  Arabic: '#00D4AA',
  'Old English': '#DC2626',
  French: '#A78BFA',
}

export default function KeyTermsGlossary({ terms, onTermClick }) {
  if (!terms || terms.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      <div className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
        Vocabulary — where these words come from
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {terms.map((entry) => {
          const color = LANGUAGE_COLORS[entry.root_language] ?? 'var(--domain-accent)'
          return (
            <button
              key={entry.term}
              onClick={() => onTermClick(entry.term, entry)}
              className="reveal text-left rounded-xl border p-4 flex flex-col gap-2"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
            >
              <div className="flex items-center gap-2">
                <span className="has-etymology font-body text-lg">{entry.term}</span>
                <span
                  className="font-mono text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${color}22`, color }}
                >
                  {entry.root_language}
                </span>
              </div>
              <p className="font-etymology italic text-sm" style={{ color: 'var(--text-secondary)' }}>
                From {entry.root_language} "{entry.root_word}" — meaning "{entry.root_meaning}"
              </p>
              <p className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>
                {entry.example_sentence}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
