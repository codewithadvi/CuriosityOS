// Explain Engine — CuriosityOS_PRD.md §2.1 / §4.2

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions'
// Groq retired the Llama 3.x line on this account. gpt-oss-120b is the
// strongest chat model still available and supports strict JSON mode.
// It is a reasoning model, so budget extra tokens for its scratch work.
const MODEL = 'openai/gpt-oss-120b'

const SYSTEM_PROMPT = `You are a brilliant, curious teacher who explains everything as if talking
to a smart 18-year-old who is genuinely curious but was never taught this
formally. Always anchor explanations to real life in India. Always explain
why something matters before how it works. Never write a long unbroken
paragraph — you communicate in tight, structured, scannable pieces that
are easy to remember, not a blog post.

For every topic, return ONLY this exact JSON object. No markdown,
no preamble, no backticks. Just valid JSON:

{
  "hook": "One sentence that makes this immediately interesting or relevant to daily life",
  "spark": "3 sentence explanation. What it is, how it works, why it exists.",
  "analogy": "One vivid, concrete real-world analogy (anchored to daily life in India where possible) that makes the mechanism click instantly. 1-2 sentences.",
  "mechanism": ["Step 1, one or two clear sentences.", "Step 2...", "Step 3...", "Step 4...", "Step 5 (optional)..."],
  "key_terms": [
    {
      "term": "the exact word as it appears in mechanism or analogy text above",
      "root_language": "Latin | Greek | Sanskrit | Arabic | Old English | French | Other",
      "root_word": "the original root word/morpheme",
      "root_meaning": "what the root word literally meant",
      "example_sentence": "a short new sentence using the term correctly, different from the mechanism text"
    }
  ],
  "fun_facts": ["A surprising, lesser-known fact about this topic — not the same fact as hook or so_what.", "A second one.", "A third one."],
  "takeaways": ["The single most important thing to remember, as a short punchy sentence.", "A second.", "A third."],
  "so_what": "One sentence: why should this person care about this today",
  "real_life_encounter": "Exactly where and how this person encounters this topic in their daily life in India",
  "connected_topics": ["topic1", "topic2", "topic3", "topic4", "topic5"],
  "search_queries": {
    "youtube": "best search query to find a great YouTube video about this",
    "article": "best search query to find a great article or blog about this"
  },
  "domain": "how_things_work | natural_science | living_world | space | earth_geography | history | economics | politics | language | culture_ideas | mathematics | body_mind",
  "difficulty": "beginner | intermediate | advanced"
}

Rules:
- "mechanism" must be 4-6 short steps, never a paragraph. Each step is one or two sentences max.
- "key_terms" must have exactly 3-5 entries, and every "term" must be a word that genuinely appears in "mechanism" or "analogy" and is actually central or technical to this topic — not filler words.
- The etymology in "key_terms" must be your best real knowledge of that word's actual linguistic root. Do not invent one — if you are not confident, pick a different, more certain term instead.
- "fun_facts" must be genuinely lesser-known, not a restatement of "hook" or "so_what".`

const STRICT_JSON_SUFFIX = '\n\nReturn ONLY valid JSON, nothing else.'

export class ExplainEngineError extends Error {
  constructor(message, cause) {
    super(message)
    this.name = 'ExplainEngineError'
    this.cause = cause
  }
}

async function callGroq(messages, options = {}) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY

  const response = await fetch(GROQ_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 4096, // Groq caps completion for this model/tier; 8k returns 413
      response_format: { type: 'json_object' },
      ...options,
    }),
  })

  if (!response.ok) {
    throw new ExplainEngineError(`Groq API responded with ${response.status}`)
  }

  const data = await response.json()
  const content = data?.choices?.[0]?.message?.content
  if (!content) {
    throw new ExplainEngineError('Groq API returned an empty response')
  }
  return content
}

function parseTopicJSON(raw) {
  // Defensively strip accidental markdown fences even though the
  // prompt forbids them — cheap insurance, not a design decision.
  const cleaned = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
  return JSON.parse(cleaned)
}

export async function explainTopic(query) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Explain this topic: ${query}` },
  ]

  let raw
  try {
    raw = await callGroq(messages)
    return parseTopicJSON(raw)
  } catch (firstError) {
    if (firstError instanceof ExplainEngineError) throw firstError

    // Malformed JSON — retry once with a stricter instruction (PRD §4.4)
    try {
      raw = await callGroq([
        ...messages,
        { role: 'user', content: STRICT_JSON_SUFFIX },
      ])
      return parseTopicJSON(raw)
    } catch {
      throw new ExplainEngineError('Could not get a clean explanation for this topic', firstError)
    }
  }
}

// Word card — the vocabulary section's core payload. Etymology first,
// then the fun turns: sibling words sharing the root, a mnemonic, and
// a vivid usage line. Free Dictionary supplies phonetics/audio and
// Datamuse supplies homophones alongside this (see src/lib/vocab.js).
export async function getWordCard(word) {
  const messages = [
    {
      role: 'system',
      content:
        'You are a playful etymologist. Return ONLY this JSON, no markdown, no backticks:\n' +
        '{\n' +
        '  "word": "the word",\n' +
        '  "one_line": "a vivid one-sentence sense of the word",\n' +
        '  "root_language": "Latin | Greek | Sanskrit | Arabic | Old English | French | Other",\n' +
        '  "root_word": "the ancestral root/morpheme",\n' +
        '  "root_meaning": "what that root literally meant",\n' +
        '  "story": "2-3 sentence story of how the word travelled from that root to today",\n' +
        '  "siblings": [{"word": "relative sharing the root", "gloss": "3-6 word meaning"}],\n' +
        '  "mnemonic": "a short, memorable hook to never forget it",\n' +
        '  "used_well": "one elegant example sentence"\n' +
        '}\n' +
        'siblings: 3-5 real words that genuinely share the same root. Only give etymology you are confident is real.',
    },
    { role: 'user', content: `Word: ${word}` },
  ]
  const raw = await callGroq(messages, { max_tokens: 900 })
  return parseTopicJSON(raw)
}

// Place card — used by the globe. Same teaching voice as explainTopic
// but shaped around a location.
export async function explainPlace(placeName) {
  const messages = [
    {
      role: 'system',
      content:
        'You are a brilliant geography teacher. For the given place return ONLY this JSON, ' +
        'no markdown, no backticks:\n' +
        '{\n' +
        '  "name": "common name of the place",\n' +
        '  "hook": "one sentence that makes this place instantly interesting",\n' +
        '  "shaped_by_land": "2-3 sentences: how geography/terrain/climate shaped life here",\n' +
        '  "one_era": "2-3 sentences on one pivotal chapter of its history",\n' +
        '  "fun_facts": ["surprising fact", "second", "third"],\n' +
        '  "if_you_visited": "one sentence on what would strike a visitor first",\n' +
        '  "neighbours_note": "one sentence on its relationship with its region"\n' +
        '}',
    },
    { role: 'user', content: `Place: ${placeName}` },
  ]
  const raw = await callGroq(messages, { max_tokens: 900 })
  return parseTopicJSON(raw)
}

// Rabbit Hole fallback — ConceptNet is the primary source for "Go
// deeper" (see src/lib/api/conceptnet.js), but its free public API
// has been unreliable. When it comes back empty, ask Groq directly
// for more branching topics instead of a dead-end button.
export async function getMoreConnections(topic, exclude = []) {
  const excludeList = exclude.length ? ` Do not repeat any of: ${exclude.join(', ')}.` : ''
  const messages = [
    {
      role: 'system',
      content:
        'You return ONLY valid JSON of the form {"topics": ["...", "..."]} with exactly 5 short ' +
        'topic strings, each 2-6 words, that a curious person could explore next after learning ' +
        'about the given topic. No markdown, no preamble, no backticks.',
    },
    { role: 'user', content: `Topic: ${topic}.${excludeList}` },
  ]

  try {
    const raw = await callGroq(messages, { max_tokens: 1200 })
    const parsed = parseTopicJSON(raw)
    const list = Array.isArray(parsed) ? parsed : parsed.topics
    return Array.isArray(list) ? list.filter((t) => typeof t === 'string') : []
  } catch {
    return []
  }
}
