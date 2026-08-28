# CURIOSITY OS — Product Requirements Document

> *"Everything you were never taught. Explained the way it should be."*

| Field | Detail |
|---|---|
| Version | v1.0 — Initial Release |
| Status | Ready to Build |
| Stack | React + Tailwind + Groq API (free tier) |
| Target | Bolt.new / v0.dev / Lovable.dev / Cursor |
| Companion Docs | DESIGN.md (typography, color, motion, components) |

---

## 1. Product Overview

Curiosity OS is a personal knowledge engine and daily learning app. It is not a course, not a quiz app, and not a Wikipedia clone. It is the tool that answers every "wait, how does that actually work?" question a curious person has — about the fridge, about inflation, about why the Himalayas exist, about what a black hole really is.

Every topic is explained in plain language, anchored to real life, and connected to the next interesting idea. The app covers 12 domains of human knowledge — from everyday physics to world history to linguistics. It is designed to be used for 10 minutes a day and leave the user feeling smarter and more curious, not overwhelmed.

> **CORE PRINCIPLE:** Every topic must answer *"so what does this mean in my life?"* before it answers *"how does it work?"*. Real-world context is not optional — it is the product.

### Problem Statement

Curious people — especially those who did not enjoy traditional education — have no great tool to satisfy their curiosity about everyday life. Wikipedia is too dry. YouTube requires you to already know what to search. School taught theory without ever explaining why it matters. This person wants to understand how their world works, but every existing tool feels like homework.

### Target User

| Attribute | Description |
|---|---|
| Age | 18–35 |
| Attitude | Curious but impatient with jargon |
| Pain Point | Knows nothing about how everyday things work |
| Goal | Become a well-rounded, knowledgeable person |
| Context | Primarily India — examples and geography start here |
| Session length | 5–15 minutes per day |

---

## 2. Feature Specifications

### 2.1 The Explain Engine (Core Feature)

A search bar at the top of every page. The user types any topic — "how does an AC work", "what caused WWI", "what is a black hole", "how do ants communicate" — and gets a structured AI-generated explanation instantly.

#### Input Sources
- Free-text search bar — any topic, any question, any curiosity
- 12 domain cards on homepage — click to browse seed topics per domain
- Connected topic chips — click any chip to search that topic immediately
- "Today's Topic" — one daily auto-selected topic from the seed list

#### AI Response Format

The Groq API (model: `llama-3.3-70b-versatile`) returns a structured JSON object for every topic. The system prompt enforces this exact schema:

```json
{
  "hook": "One sentence that makes this immediately interesting or relevant to daily life",
  "spark": "3 sentence explanation. What it is, how it works, why it exists.",
  "understand": "5-7 paragraph explanation with analogy, mechanism, surprising fact, real-life link.",
  "so_what": "One sentence: why should this person care about this today",
  "real_life_encounter": "Exactly where and how this person encounters this in their daily life in India",
  "connected_topics": ["topic1", "topic2", "topic3", "topic4", "topic5"],
  "search_queries": {
    "youtube": "best search query to find a great YouTube video about this",
    "article": "best search query to find a great article or blog about this"
  },
  "domain": "one of the 12 domain slugs",
  "difficulty": "beginner | intermediate | advanced"
}
```

> **Rule:** Return ONLY valid JSON. No markdown, no preamble, no backticks.

#### Output — Three Depth Levels

| Level | Content |
|---|---|
| **Spark** | 3 sentences. What it is, how it works, why it exists. For when you have 30 seconds. |
| **Understand** | 5–7 paragraphs with analogy, mechanism, surprising fact, real-life link. For when you have 5 minutes. |
| **Deep Dive** | Full Understand text + resource links (YouTube, article, Wikipedia). For when you want to go all in. |

#### UI Components on Topic View

- **Hook Card** — the hook line in large Fraunces type, domain tag badge, difficulty badge
- **Depth Selector** — Spark / Understand / Deep Dive toggle (pill group, DM Mono font)
- **"So What" callout box** — highlighted with domain accent color, always visible at all depth levels
- **"In Your Life" box** — where this topic appears in the user's daily life in India specifically
- **Resource Links** — YouTube search, Google article search, Wikipedia (shown in Deep Dive only)
- **Connected Topics** — 5 clickable chips, each triggers a new Explain Engine search
- **Save Button** — saves topic card to My Library in localStorage
- **Rabbit Hole Button** — reveals 5 more branching ideas via ConceptNet

---

### 2.2 The 12 Domains

Every topic belongs to one of 12 domains. Each domain has its own color, icon, and full visual atmosphere (see DESIGN.md). Each domain contains 8 pre-loaded seed topics that appear on the domain landing page.

| Domain | Slug | 8 Seed Topics |
|---|---|---|
| How Things Work | `how_things_work` | AC, fridge, transformer, GPS, nuclear reactor, internet packet routing, car engine, solar panels |
| Natural Science | `natural_science` | Why soap cleans grease, how vaccines work, why the sky is blue, how magnets work, how photosynthesis works, why ice floats, how sound travels, what happens when something burns |
| Living World | `living_world` | How ants communicate, why zebras have stripes, how trees communicate, octopus intelligence, what makes a species, how birds navigate, how venom works, why animals sleep |
| Space | `space` | How stars are born and die, what a black hole really is, why we haven't found aliens, how the moon affects tides, what dark matter is, how rockets escape gravity, what happens at the edge of the universe, how time dilation works |
| Earth & Geography | `earth_geography` | Why Rajasthan is a desert, how the monsoon works, what tectonic plates are, why the Himalayas exist, how rivers form, why some places have earthquakes, what makes a rainforest, how oceans regulate climate |
| History | `history` | How the British took over India, what caused World War I, the Mongol Empire explained, how the French Revolution happened, what the Silk Road was, how the Roman Empire fell, what the Cold War was really about, how India's independence movement worked |
| Economics | `economics` | How inflation works, what GDP actually measures, how banks create money, why some countries stay poor, what a stock market is, how trade works between countries, what a recession is, how taxes work |
| Politics | `politics` | How India's constitution was made, what the United Nations does, how elections can be manipulated, what geopolitics means, how democracy works, what NATO is, how laws are made in India, what diplomacy is |
| Language | `language` | How languages die, why Hindi has Sanskrit roots, how the alphabet was invented, what makes a language tonal, how babies learn language, why English is everywhere, how sign languages work, what a language family is |
| Culture & Ideas | `culture_ideas` | What the Renaissance was, how Buddhism spread across Asia, what Stoicism is, why art movements happen, what the Enlightenment changed, how music theory works, what mythology is for, how philosophy began |
| Mathematics | `mathematics` | What infinity really means, why probability feels wrong, what calculus was invented for, what encryption is built on, what prime numbers are for, how statistics can lie, what game theory is, what fractals are |
| Body & Mind | `body_mind` | How memory works, why we sleep, what happens under anesthesia, how addiction rewires the brain, why placebos work, how the immune system learns, what emotions are neurologically, how digestion works |

---

### 2.3 The Dictionary / Etymology Feature

Every technical or interesting word that appears in any topic text is clickable. This is the feature that makes Curiosity OS feel alive — words are doors, not just labels.

#### How it works
- After the AI response renders, scan the `understand` text for words longer than 7 characters that have etymology data in the Free Dictionary API
- Wrap matching words in a `<span>` with a dotted underline in the domain accent color
- On click: open the Etymology Popup with a spring animation (slides up from below the word)

#### Etymology Popup contains
- The word rendered in IM Fell English font (old-style serif — feels ancient)
- Phonetic pronunciation + audio play button (from Free Dictionary API)
- Origin language as a colored pill: Latin = gold, Sanskrit = saffron, Arabic = teal, Greek = blue, Old English = warm red
- The etymology story in italic IM Fell English
- Year first used in English (rendered in DM Mono)
- "Search this topic →" button — triggers full Explain Engine search on the word
- "See on Etymonline →" link — deep links to `etymonline.com/word/{word}`

#### CSS for clickable words
```css
.has-etymology {
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-color: var(--domain-accent);
  text-underline-offset: 4px;
  cursor: pointer;
}
```

#### Etymology Popup animation
```css
/* Spring animation — not a fade, a spring. It feels alive. */
animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
```

---

### 2.4 Connected Topics Engine

Every topic shows 5 connected topics. These are semantically related via ConceptNet, which provides actual knowledge-graph relationships (causes, used-for, made-of, related-to) between concepts — not random associations.

#### API stack for connections

| API | Endpoint | Purpose |
|---|---|---|
| ConceptNet | `api.conceptnet.io/c/en/{topic}` | Semantic related concepts with relationship types |
| Wikipedia REST | `en.wikipedia.org/api/rest_v1/page/summary/{topic}` | Summary + thumbnail for topic card previews |
| Wikidata | `query.wikidata.org` | Structured facts — dates, populations, measurements — shown as data chips |
| Open Library | `openlibrary.org/search.json?q={topic}` | 1–2 book suggestions per topic for the "go deeper" layer |
| arXiv | `export.arxiv.org/find/all?query={topic}` | Real research papers for science topics (summarized by AI) |
| YouTube Data API v3 | `youtube.googleapis.com/youtube/v3/search` | Video thumbnail + ID to embed directly (10k units/day free) |
| Unsplash API | `api.unsplash.com/search/photos` | Beautiful header image for every topic card (50 req/hour free) |

#### The Rabbit Hole Button
- On every topic: a "Go Deeper →" button
- Reveals 5 more branching ideas from this topic via ConceptNet
- Example chain: AC → refrigerant chemistry → ozone layer → climate change → Paris Agreement
- Each branch is a clickable chip that triggers the full Explain Engine

#### Fallback if ConceptNet returns nothing
Ask the AI to generate 5 connected topics as part of the main Groq response (already in the JSON schema as `connected_topics`).

---

### 2.5 Geography Mode

A dedicated mode for exploring the world spatially. Starts with India, then expands to the world. Uses Leaflet.js (free, open source).

#### India First
- Clickable SVG/tile map of India
- Click any state → topic card appears with: terrain, climate, major rivers, economy, famous for, historical significance, one surprising fact
- Each state card powered by the Explain Engine with a geography-specific system prompt
- Data enriched by Wikidata (structured facts like population, capital, area)

#### World Mode
- Continent → Country drill-down
- Each country card: terrain type, climate, what it produces, a defining historical moment, one surprising fact
- Powered by Wikidata (facts) + Explain Engine (narrative)

---

### 2.6 History Mode — Story Arcs

History is not presented as a timeline of dates. It is told as story arcs — narrative episodes that explain cause, conflict, and consequence.

#### Pre-built Story Arcs (launch set)
- **How India Became India** — Mauryas → Mughals → British → Independence
- **The World Wars** — causes, key figures, turning points, aftermath of both wars
- **How Science Changed Everything** — Newton, Darwin, Einstein, and what they actually proved
- **The Great Empires** — Rome, Mongols, Ottomans, British — how they rose and collapsed
- **The Making of the Modern World** — French Revolution → Industrial Revolution → Cold War → Internet

#### Arc structure
Each arc is broken into 5–10 episodes. Each episode is a 5-minute read generated by the Explain Engine with a history-specific system prompt that emphasizes story, cause-and-effect, and key figures over dates and timelines.

---

### 2.7 Progress & Habit Tracking

All data stored in `localStorage` — no account required, no backend, no database.

| Feature | Description |
|---|---|
| Streak Counter | Days in a row the user opened the app and explored at least one topic |
| Topics Explored | Running count of unique topics searched or viewed |
| Domain Heatmap | Visual showing which of the 12 domains have been most explored |
| Today's Topic | One seed topic per day, consistent within the day (date-keyed in localStorage) |
| My Library | All saved topic cards with domain tag, date saved, and hook line. Removable. |
| Weekly Summary | Simple card shown on Mondays: "This week you learned X topics across Y domains" |

---

## 3. Pages & Routes

| Route | Content |
|---|---|
| `/` | Hero search bar + 12 domain cards grid + Today's Topic sidebar + streak counter |
| `/topic/:slug` | Full topic view — hook, depth selector, content, so-what box, resource links, connected topics |
| `/domain/:id` | Domain landing — domain intro + 8 seed topic cards + scoped search within domain |
| `/geography` | India map mode → world mode with continent/country drill-down |
| `/history` | Story arcs grid → individual arc player (episode by episode) |
| `/library` | My Library — all saved topic cards in a browsable grid |
| `/word/:term` | Etymology deep-dive — full etymology popup as a standalone shareable page |

---

## 4. Technical Specification

### 4.1 Stack

| Layer | Technology |
|---|---|
| Framework | React (Vite) |
| Styling | Tailwind CSS — with DESIGN.md custom token overrides |
| AI | Groq API — model: `llama-3.3-70b-versatile` (free tier) |
| Maps | Leaflet.js (free, open source) |
| Storage | localStorage — no backend, no auth, no database needed |
| Fonts | Google Fonts: Fraunces, Source Serif 4, DM Mono, IM Fell English |
| Icons | Lucide React (free, consistent) |
| Deployment | Vercel or Netlify (both free at this scale) |

### 4.2 Groq API Setup

**Get your free key:** `console.groq.com` — no credit card needed.  
**Store as:** `VITE_GROQ_API_KEY` in `.env` file.  
**Access in React:** `import.meta.env.VITE_GROQ_API_KEY`

#### API call structure
```javascript
const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Explain this topic: ${userQuery}` }
    ],
    temperature: 0.7,
    max_tokens: 2000
  })
});
```

#### Full system prompt to use for every call
```
You are a brilliant, curious teacher who explains everything as if talking 
to a smart 18-year-old who is genuinely curious but was never taught this 
formally. Always anchor explanations to real life in India. Always explain 
why something matters before how it works.

For every topic, return ONLY this exact JSON object. No markdown, 
no preamble, no backticks. Just valid JSON:

{
  "hook": "One sentence that makes this immediately interesting or relevant to daily life",
  "spark": "3 sentence explanation. What it is, how it works, why it exists.",
  "understand": "5-7 paragraph explanation with a great real-life analogy. Cover: what it is, how it works, why it matters, one surprising fact, and where the person encounters this in their own life in India.",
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
```

### 4.3 Free External APIs

All of the following are completely free with no credit card required:

| API | Endpoint | Purpose |
|---|---|---|
| ConceptNet | `https://api.conceptnet.io/c/en/{topic}` | Semantic related concepts |
| Wikipedia REST | `https://en.wikipedia.org/api/rest_v1/page/summary/{topic}` | Topic summary + thumbnail image |
| Wikidata | `https://query.wikidata.org/sparql` | Structured facts (dates, populations, etc.) |
| Free Dictionary | `https://api.dictionaryapi.dev/api/v2/entries/en/{word}` | Definitions, phonetics, audio pronunciation |
| Datamuse | `https://api.datamuse.com/words?rel_trg={word}` | Word associations for etymology sidebar |
| Open Library | `https://openlibrary.org/search.json?q={topic}` | Book recommendations per topic |
| arXiv | `https://export.arxiv.org/find/all?query={topic}` | Research papers for science topics |

**Free-tier APIs (generous limits, no card needed to start):**

| API | Free Tier |
|---|---|
| YouTube Data API v3 | 10,000 units/day — fetch video thumbnail + ID |
| Unsplash API | 50 requests/hour — header images for topic cards |

### 4.4 Error Handling Rules

- **Groq API fails:** Show a friendly error card with a "Try again" button. Never show raw error messages to the user.
- **Malformed JSON response:** Automatically retry once with a stricter `"Return ONLY valid JSON, nothing else"` instruction appended to the prompt.
- **ConceptNet returns nothing:** Fall back to using the `connected_topics` array already in the Groq JSON response.
- **Unsplash fails:** Show a domain-colored CSS gradient placeholder — never a broken image icon.
- **Loading state:** Skeleton cards with shimmer animation in the domain accent color — not a spinner. Three skeleton bars representing hook, content, and connected topics.

---

## 5. Design Summary

Full specifications are in `DESIGN.md`. This section covers only the non-negotiable decisions.

### 5.1 Visual Identity

| Token | Value |
|---|---|
| Base background | `#0A0A0F` — near-black with slight blue tint. Never pure black. |
| Text primary | `#F0EEE8` — warm white. Easier on eyes than pure white. |
| Brand accent | `#6C63FF` — the Curiosity OS purple. Used for logo and global UI chrome. |
| Domain accents | 12 unique hex colors — one per domain. Full list in DESIGN.md. |
| Domain Aura | A large barely-visible radial gradient bloom that shifts per domain. The signature element of the whole app. |

### 5.2 Typography (Google Fonts — all free)

| Font | Role |
|---|---|
| Fraunces | All topic titles, hook lines, domain headings. Variable font — use the wonky axis for personality. |
| Source Serif 4 | All body and reading text. Line-height 1.75 for comfortable long reading. |
| DM Mono | All labels, tags, data chips, domain badges, metadata. Uppercase, letter-spaced. |
| IM Fell English | **ONLY** for etymology popups. Makes word origins feel genuinely ancient. |

### 5.3 Domain Themes

Each of the 12 domains has its own background atmosphere, accent color, typography treatment, and signature decorative element. A user should feel like they've entered a different space when they switch domains — not just see a different accent color. Full specs for all 12 in DESIGN.md under "Domain-Specific Page Themes".

### 5.4 Animation Principles

- **Search results:** Staggered slide-up sequence — hook first, then content, then chips (not all at once)
- **Etymology popup:** Spring animation `cubic-bezier(0.34, 1.56, 0.64, 1)` — feels alive, not mechanical
- **Domain switch:** Background color bleeds toward the new domain's palette over 400ms — a slow bleed, not an instant swap
- **Loading:** Shimmer skeleton cards in domain accent color
- **All animations:** Respect `prefers-reduced-motion` — fully disabled if the user has it set

---

## 6. Build Order

Build in this exact sequence. Each phase produces a fully usable product on its own. Stop at any phase and it still works.

| Phase | What to Build |
|---|---|
| **Phase 1 — Core** | Search bar + Groq API Explain Engine + topic view with all 3 depth levels + so-what box + connected topic chips. This alone is the product. |
| **Phase 2 — Domains** | 12 domain cards on homepage + 8 seed topics per domain + domain visual themes from DESIGN.md |
| **Phase 3 — Dictionary** | Etymology feature — dotted underlines on words, spring-animated popup, IM Fell English treatment, Free Dictionary API |
| **Phase 4 — Connections** | ConceptNet integration for connected topics + Rabbit Hole button + Wikipedia card thumbnails |
| **Phase 5 — Geography** | India map mode (Leaflet.js) + state detail cards + world continent/country drill-down |
| **Phase 6 — History** | Story arcs page + episode-by-episode player + 5 pre-built arc stubs |
| **Phase 7 — Progress** | Streak counter, My Library, domain heatmap, Today's Topic, weekly summary card |
| **Phase 8 — Polish** | Domain Aura animation, YouTube API video cards, Unsplash images, full mobile optimization |

---

## 7. How to Use These Documents

Give both `PRD.md` and `DESIGN.md` to your AI coding tool together. Use this exact instruction:

> *"Build Curiosity OS exactly as specified in PRD.md. For all visual and typography decisions — colors, fonts, spacing, animations, component styles — follow DESIGN.md strictly and do not substitute generic Tailwind defaults where DESIGN.md specifies otherwise. Build Phase 1 only first."*

**Recommended tools:**
- **Bolt.new** — best for full app generation from a detailed spec in one shot
- **Lovable.dev** — good for React apps, handles Tailwind well
- **v0.dev** — best for component-by-component building
- **Cursor** — best if you want to code alongside the AI with full control

**After building:**
1. Go to `console.groq.com` and get your free API key (2 minutes, no card)
2. Create a `.env` file and add `VITE_GROQ_API_KEY=your_key_here`
3. Deploy free on Vercel or Netlify
4. Total cost: **$0**

---

*Curiosity OS — PRD v1.0 — Build something worth being curious about.*
