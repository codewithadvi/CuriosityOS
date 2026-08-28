# DESIGN.md — Curiosity OS
## "Everything you were never taught. Explained the way it should be."

---

## APIs for Connected Topics (Beyond Groq)

Before the visual design — here are the free APIs that power the smart 
connections and word origin features:

### For Connected Topics & Semantic Discovery
- **ConceptNet API** (free, no key needed)  
  `https://api.conceptnet.io/c/en/refrigerator`  
  Returns related concepts, causes, used-for, made-of relationships.  
  Perfect for the "connected topics" web. Completely free.

- **Wikipedia REST API** (free, no key needed)  
  `https://en.wikipedia.org/api/rest_v1/page/summary/{topic}`  
  Returns summary, thumbnail image, extract. Use as a fallback card 
  for any topic.

- **Wikidata API** (free, no key needed)  
  For structured facts — population of a country, discovery date of 
  an element, birth year of a historical figure. Machine-readable facts 
  you can display as data chips on topic cards.

- **Open Library API** (free, no key)  
  `https://openlibrary.org/search.json?q={topic}`  
  Suggest books related to every topic. Great for the "go deeper" layer.

- **arxiv API** (free, no key)  
  For science topics — surface real research papers summarized by the AI.

### For Word Origins (Etymology)
- **Free Dictionary API** (free, no key)  
  `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`  
  Returns definitions, phonetics, audio pronunciation, parts of speech.

- **Etymonline** (scrape-friendly for personal use)  
  Best etymology source on the internet. For each word clicked, 
  deep-link to `https://etymonline.com/word/{word}`

- **Datamuse API** (free, no key)  
  Word associations, rhymes, related words. Use to suggest 
  vocabulary connections.

### For Media Links
- **YouTube Data API v3** (free tier: 10,000 units/day)  
  Search for videos per topic, get thumbnail + video ID.  
  Embed directly in the app.

- **Unsplash API** (free tier: 50 requests/hour)  
  Pull a beautiful header image for every topic card.

---

## The Design Philosophy

Curiosity OS is not a productivity app. It is not a dashboard.  
It is a **place people want to stay in** — like a museum you can get 
lost in, or a library that feels alive.

The core design tension: **rigorous but joyful**. Every domain has its 
own visual personality. You should *feel* like you're in space when you 
read about black holes. You should *feel* the texture of history when 
you read about empires. Typography, color, and layout do that work.

The one rule: **every page earns its look from its content, not from 
a template.**

---

## Color System

### Base (all pages share this foundation)
```
--bg-void:        #0A0A0F   /* near-black, slightly blue — not pure black */
--bg-surface:     #111118   /* card backgrounds */
--bg-elevated:    #1A1A24   /* hover states, modals */
--text-primary:   #F0EEE8   /* warm white — easier on eyes than pure white */
--text-secondary: #9A98A0   /* secondary labels */
--text-muted:     #4A4852   /* placeholders, dividers */
--border:         #2A2832   /* subtle borders */
```

### Domain Color Tokens (each domain gets its own accent + glow)
```
/* How Things Work */
--domain-machines:    #FF6B2B   /* hot amber-orange, industrial heat */
--domain-machines-glow: rgba(255, 107, 43, 0.15)

/* Natural Science */
--domain-science:     #00D4AA   /* electric teal, lab vibes */
--domain-science-glow: rgba(0, 212, 170, 0.15)

/* Living World */
--domain-life:        #7DDB61   /* vivid plant green */
--domain-life-glow:   rgba(125, 219, 97, 0.15)

/* Space */
--domain-space:       #A78BFA   /* deep violet-purple, cosmic */
--domain-space-glow:  rgba(167, 139, 250, 0.15)

/* Earth & Geography */
--domain-earth:       #F59E0B   /* warm gold, terrain maps */
--domain-earth-glow:  rgba(245, 158, 11, 0.15)

/* History */
--domain-history:     #DC2626   /* deep red, war and blood and empire */
--domain-history-glow: rgba(220, 38, 38, 0.15)

/* Economics */
--domain-economics:   #10B981   /* money green, but elegant */
--domain-economics-glow: rgba(16, 185, 129, 0.15)

/* Politics */
--domain-politics:    #3B82F6   /* institutional blue */
--domain-politics-glow: rgba(59, 130, 246, 0.15)

/* Language */
--domain-language:    #F97316   /* warm saffron — ink and manuscripts */
--domain-language-glow: rgba(249, 115, 22, 0.15)

/* Culture & Ideas */
--domain-culture:     #EC4899   /* vivid pink, art energy */
--domain-culture-glow: rgba(236, 72, 153, 0.15)

/* Mathematics */
--domain-math:        #06B6D4   /* cyan, clean and precise */
--domain-math-glow:   rgba(6, 182, 212, 0.15)

/* Body & Mind */
--domain-body:        #F43F5E   /* rose-red, blood and neurons */
--domain-body-glow:   rgba(244, 63, 94, 0.15)
```

---

## Typography System

This is the most important section. Typography is the personality.
Use Google Fonts (all free).

### The Font Stack

**Display / Hero headings**
`Fraunces` — A variable font with optical sizes. Has a "wonky" axis 
that makes it feel handcrafted and alive. Use for topic titles, 
domain headings, the big hook line. Set at weight 700–900.
`@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&display=swap')`

**Body / Reading text**
`Source Serif 4` — Optimized for long reading on screens. Feels 
editorial and serious without being stiff. Use for all Understand-level 
explanations.
`@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&display=swap')`

**UI / Labels / Data**
`DM Mono` — Clean mono for tags, domain labels, word counts, 
data chips. Creates a nice contrast with the serif body.
`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap')`

**Word Origin / Etymology special treatment**
`IM Fell English` — An old-style serif that looks like it came from 
a 17th century book. Use ONLY in the etymology popup/card to make 
it feel ancient and special.
`@import url('https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap')`

**Spark text (the 3-sentence version)**
`Instrument Serif` — Elegant, confident. Good for the short 
punchy explanations.

### Type Scale
```css
--text-xs:    0.75rem;    /* DM Mono tags */
--text-sm:    0.875rem;   /* Secondary labels */
--text-base:  1.0625rem;  /* Body text (slightly larger than 16px) */
--text-lg:    1.25rem;    /* Lead paragraph */
--text-xl:    1.5rem;     /* Section headings */
--text-2xl:   2rem;       /* Topic title on card */
--text-3xl:   2.75rem;    /* Hook line */
--text-4xl:   3.75rem;    /* Hero / Domain heading */
--text-hero:  clamp(3rem, 8vw, 7rem); /* Homepage hero */

--leading-tight:  1.15;
--leading-read:   1.75;   /* Body text — generous for readability */
--leading-display: 1.05;  /* Big display type — tight */

--tracking-tight: -0.03em;  /* Display headings */
--tracking-wide:  0.08em;   /* DM Mono tags, all caps labels */
```

---

## Domain-Specific Page Themes

Each domain page feels like a completely different place.
Same layout structure, totally different atmosphere.

### SPACE — "The Void"
```
Background: radial gradient from #0D0B1E (center) to #050509 (edges)
Scattered CSS star field (tiny white dots, varying opacity, CSS only)
Accent: --domain-space (#A78BFA)
Topic cards: semi-transparent, slight blur backdrop, purple glow border
Typography: Fraunces at maximum optical size setting (144)
             feels monumental, like carved into rock
Signature element: Subtle animated nebula blob in background 
                   (CSS radial gradient, very slow pulse animation)
Numbers/data: DM Mono in purple, feels like mission control
Section divider: a single thin horizontal line that slowly fades 
                 out on both ends
```

### HISTORY — "The Archive"
```
Background: #0F0A08 — very dark sepia, warm black
Texture: subtle noise texture via CSS (gives it a paper/aged feel)
Accent: --domain-history (#DC2626)
Typography: Fraunces in italic for all headings 
             (feels like old newspaper headlines)
Topic cards: slightly warm dark backgrounds (#1A1208)
             red line on left border (like a bookmark)
Signature element: A faint aged map grid pattern in the background
                   (CSS SVG pattern, very low opacity)
Dates & numbers: DM Mono in red
Quote styling: Large quotation marks in Fraunces, huge and faded, 
               sitting behind the quote text
Section feeling: Like opening a very old, very important book
```

### LIVING WORLD — "The Field"
```
Background: #050E08 — darkest green-black
Accent: --domain-life (#7DDB61)
Typography: Fraunces upright (not italic), feels grounded
            Source Serif 4 for body — very readable, naturalist field note
Topic cards: Organic border-radius (not uniform — use 
             border-radius: 16px 8px 16px 8px for slight asymmetry)
Signature element: Thin growing vine/branch SVG illustration 
                   in the far corner of the page (CSS drawn, 
                   very subtle, dark green on dark green)
Tags: Green pills with dark text
Data chips: Leaf-shaped (border-radius: 50% 0 50% 0)
The vibe: David Attenborough's notebook
```

### ECONOMICS — "The Exchange"
```
Background: #050F0A
Accent: --domain-economics (#10B981)
Typography: ALL headings set in DM Mono (monospace for economics 
            feels like a terminal, like Bloomberg)
            Body stays in Source Serif 4
Topic cards: Table-like structure, feels like a spreadsheet 
             come to life — clean rows, thin dividers
Signature element: A ticker-tape style scrolling strip at the top 
                   of domain pages showing: GDP, INFLATION, TRADE, 
                   CURRENCY — just as atmosphere, not real data
Numbers: Always large, always in DM Mono, always in green
The vibe: The Economist crossed with a trading terminal
```

### LANGUAGE — "The Scriptorium"
```
Background: #0F0905 — ink black with warm undertone
Accent: --domain-language (#F97316) — saffron/ink orange
Typography: The most expressive typography of all domains
            Mix scripts decoratively in headings — 
            if topic is about Hindi, show "भाषा" large and faded 
            behind the English heading
            IM Fell English for all etymology cards
Topic cards: Feel like manuscript pages — 
             slightly off-white text (#E8E0D0) on very dark warm bg
Signature element: Large IPA phonetic symbol or a letter from 
                   another script, huge, faded, in the corner 
                   of each topic card
The vibe: A medieval scriptorium with a neon sign
```

### MATHEMATICS — "The Proof"
```
Background: #050A0F — cold blue-black
Accent: --domain-math (#06B6D4)
Typography: Headings in Fraunces — the contrast between 
            a warm serif and cold cyan is intentional
            Equations and formulas: always DM Mono
Topic cards: Grid-paper background texture (very subtle CSS SVG)
             Feels like a mathematician's notebook
Signature element: Each topic card has a small relevant equation 
                   or symbol in the corner, huge and faded:
                   ∞ for infinity, π for pi, Σ for series, etc.
The vibe: A proof written on a blackboard in a beautiful old 
          university
```

### HOW THINGS WORK — "The Workshop"
```
Background: #0D0905 — warm dark, like machine oil
Accent: --domain-machines (#FF6B2B)
Typography: Fraunces heavy (900 weight) for headings — 
            bold and industrial
            Body in Source Serif 4 — clear, instructional
Topic cards: Technical feel — straight edges (border-radius: 4px)
             thin orange accent border on top
             Blueprint-style dashed borders on diagrams
Signature element: Isometric dot grid in background 
                   (CSS SVG pattern, very low opacity)
                   Feels like engineering paper
The vibe: A Haynes manual designed by a great art director
```

### BODY & MIND — "The Lab"
```
Background: #0F0508 — very dark rose-black
Accent: --domain-body (#F43F5E)
Typography: Clean, precise — like medical documentation 
            but warm and human
            Use Fraunces italic for emotional/psychological topics
            Keep upright for anatomical/physiological topics
Topic cards: Clean white-on-dark, thin rose border
Signature element: Subtle circuit-board pattern (CSS) 
                   that looks like neurons from far away
The vibe: A hospital crossed with a philosophy department
```

---

## The Etymology / Word Origin Feature

This is the most distinctive and delightful feature. 
Design it as a completely separate "interruption" experience.

**Trigger:** Any word in any text that is longer than 7 characters 
and has etymology data gets a subtle dotted underline.

**Visual treatment of underlined words:**
```css
.has-etymology {
  text-decoration: underline;
  text-decoration-style: dotted;
  text-decoration-color: var(--domain-accent);
  text-underline-offset: 4px;
  cursor: pointer;
}
```

**The Etymology Popup — design this as a small card that slides up:**
```
Font: IM Fell English (the old-style serif)
Background: #1A1408 (very warm dark, almost like aged paper)
Border: 1px solid var(--domain-accent) at low opacity

Layout of the popup:
┌─────────────────────────────────────────┐
│  WORD                        [origin tag]│
│  /phonetic/               🔊             │
│  ─────────────────────────────────────  │
│  "From Latin refrigerāre, meaning        │
│  'to make cool again' — re (again) +    │
│  frigerāre (to cool) from frigus         │
│  (cold). First used in English: 1611."  │
│  ─────────────────────────────────────  │  
│  [Explore this word →]  [Search topic]  │
└─────────────────────────────────────────┘

The date (1611) appears in DM Mono
The etymology text appears in IM Fell English italic
The origin tag (Latin / Old French / Sanskrit etc) 
  appears as a colored pill matching the source language:
  Latin: gold, Sanskrit: saffron, Arabic: teal, 
  Greek: blue, Old English: warm red
```

---

## Component Design Specs

### The Search Bar (homepage hero)
```
Width: 100% on mobile, 700px max on desktop
Height: 64px
Border-radius: 16px
Background: #1A1A24
Border: 1.5px solid #2A2832
On focus: border changes to var(--domain-accent) with glow
           box-shadow: 0 0 0 4px rgba(domain-accent, 0.12)
Font: Fraunces, 1.1rem, weight 400
Placeholder: Source Serif 4 italic, muted color
             rotates every 3 seconds between example queries
             fade transition between rotations
Icon: Magnifying glass, right side, muted, turns accent on focus

Below the bar: 
  Show 3-4 "Try asking:" chips in DM Mono that are clickable
  These rotate daily
```

### Topic Cards (in explore grids)
```
Width: fills grid column
Padding: 24px
Border-radius: 12px (domain-specific exceptions above)
Background: --bg-surface
Border: 1px solid --border
Top accent bar: 3px solid var(--domain-accent)

On hover:
  background shifts to --bg-elevated
  border-color shifts to var(--domain-accent) at 40% opacity
  box-shadow: 0 8px 32px var(--domain-glow)
  transform: translateY(-2px)
  transition: all 0.2s ease

Card anatomy:
  [domain tag — DM Mono, tiny, domain-accent color]
  [Topic title — Fraunces, 1.4rem, tight tracking]
  [Hook line — Source Serif 4 italic, muted, 2 lines max]
  [bottom row: difficulty badge | save icon]
```

### Domain Cards (the 12 on homepage)
```
Aspect ratio: roughly square, 1.2:1
Large icon (emoji or custom SVG) centered, 48px
Domain name: Fraunces, large
Tagline: DM Mono, tiny, muted
Background: very subtle radial gradient of domain glow color
Border: 1px solid domain-accent at 20% opacity
On hover: glow intensifies, slight scale up (1.02)
```

### Depth Selector (Spark / Understand / Deep Dive)
```
Three buttons in a pill group
Inactive: transparent bg, muted text
Active: domain-accent background, dark text on top
        no border-radius gaps between buttons
Font: DM Mono, uppercase, letter-spacing: 0.1em
Height: 36px
```

### The "So What" Box
```
Background: domain-accent at 8% opacity
Border-left: 3px solid domain-accent
Padding: 16px 20px
Font: Source Serif 4, slightly larger than body, 1.1rem
Text: --text-primary (not muted)
Label above: DM Mono, tiny, uppercase "SO WHAT"
```

### Connected Topics Chips
```
Style: pill shaped, border-radius: 100px
Background: --bg-elevated
Border: 1px solid --border
Font: DM Mono, 0.8rem
Icon: small arrow →
On hover: border turns domain-accent, text turns domain-accent
On click: triggers new search (with a fun slide transition)
Layout: horizontal scroll on mobile, wrap on desktop
```

### Streak / Progress Counter
```
Streak number: Fraunces, huge (4rem), domain-accent color
"day streak" label: DM Mono, tiny, below
Progress bar: thin, domain-accent, rounded
Topics explored: DM Mono counter, muted
```

---

## Motion & Animation Guidelines

**Philosophy:** Motion should feel like the world coming alive, 
not a UI framework's defaults.

### Page / Route Transitions
When switching domains: the background color warms or cools 
toward the new domain's palette over 400ms. 
Not an instant swap — a slow bleed.

### Search Results Appearing
Not a fade-in of all elements at once.
Sequence:
1. Hook line slides up (0ms delay)
2. Domain tag fades in (50ms delay)
3. Depth selector appears (100ms delay)
4. Content section slides up (150ms delay)
5. Connected topics chips pop in one by one (200ms, 40ms stagger)

### Etymology Popup
Slide up from below the word, 
slight spring (cubic-bezier(0.34, 1.56, 0.64, 1))
Not a fade. A spring. It feels alive.

### Hover on clickable words
Very subtle color shift on hover (100ms)
The dotted underline smoothly changes color

### Domain switching (sidebar)
Active domain indicator slides (not jumps) to the new selection

### Loading State
Not a spinner. 
Three horizontal bars that represent:
  - Hook (short bar)
  - Content (long bar)  
  - Connected topics (medium bar)
All with a shimmer animation in the domain's accent color.
Feels like the content is about to materialize.

---

## Layout Structure

### Desktop (1200px+)
```
┌──────────────────────────────────────────────────────┐
│  CURIOSITY OS                          [streak] [lib] │
│  ──────────────────────────────────────────────────  │
│  [         SEARCH BAR — full width                  ] │
│  ──────────────────────────────────────────────────  │
│                                                       │
│  [sidebar 220px] │ [main content area — flex]         │
│                  │                                    │
│  Domain list     │  Topic card / explore grid         │
│  ─────────────   │                                    │
│  Today's Topic   │                                    │
│  ─────────────   │                                    │
│  Progress        │                                    │
└──────────────────────────────────────────────────────┘
```

### Mobile
```
┌─────────────────────────┐
│  CURIOSITY OS  [streak] │
│  ──────────────────────  │
│  [   SEARCH BAR       ] │
│  ──────────────────────  │
│                          │
│  [main content area]     │
│                          │
│  ──────────────────────  │
│ [⚡][🌿][🌌][📍][📜][💰] │  ← domain tab bar
└─────────────────────────┘
```

---

## The Homepage (before any search)

This is the first impression. It must make someone feel like 
they've found something rare.

```
Center of screen:
  [App name in Fraunces, large, light weight]
  "Everything you were never taught."
  "Explained the way it should be."
  [Subline in Source Serif 4 italic, muted:
   "From how your fridge works to why empires fall."]
  
  [Big search bar]
  
  [Try: chips — rotating daily examples]

Below the fold:
  "Explore by domain" heading in DM Mono, uppercase, spaced
  12 domain cards in a 4x3 grid (desktop) / 2x6 (mobile)
  Each card glows its domain color on hover

Far right sidebar or bottom:
  "Today's topic" — one featured card, larger, 
  with a "Start here" CTA
```

---

## Accessibility & Performance Notes

- All domain accent colors meet 4.5:1 contrast ratio on dark backgrounds
- Animated elements respect `prefers-reduced-motion` — 
  turn off all transitions if set
- Font loading: use `font-display: swap` on all Google Fonts
- Images from Unsplash: always lazy loaded, always with alt text
- Etymology popups: fully keyboard accessible (Tab to focus, 
  Enter to open, Escape to close)
- Loading skeletons prevent layout shift (no CLS)

---

## The Single Signature Element

The one thing Curiosity OS will be remembered for:

**The Domain Aura.**

When you land on a domain page or open a topic from that domain, 
the entire app's "atmosphere" slowly shifts. Not just accent colors — 
the background gets a barely-visible large circular gradient that 
breathes the domain color. Space pages have a faint purple nebula 
bloom in the top right. History pages have a warm crimson ember 
glow in the bottom left. Living World has a green root-like gradient 
spreading from one corner.

It is 95% invisible. But you feel it.
It makes every domain feel like a different country.

Implementation:
```css
.domain-aura {
  position: fixed;
  width: 800px;
  height: 800px;
  border-radius: 50%;
  background: radial-gradient(
    circle, 
    var(--domain-glow) 0%, 
    transparent 70%
  );
  pointer-events: none;
  z-index: 0;
  transition: background 1.2s ease, transform 1.2s ease;
  /* position shifts per domain */
}
```

---

## File Structure for Styles

```
/src/styles/
  base.css          ← reset, CSS variables, dark base
  typography.css    ← all font imports, type scale, text utilities
  domains.css       ← all 12 domain color tokens + aura classes
  components.css    ← cards, buttons, chips, search bar
  animations.css    ← all keyframes and transition classes
  etymology.css     ← the popup, IM Fell English treatment
```

---

*Give this DESIGN.md to your AI coding tool along with the main prompt. 
Tell it: "Follow DESIGN.md strictly for all visual decisions. 
Do not use generic Tailwind defaults where this document specifies otherwise."*
