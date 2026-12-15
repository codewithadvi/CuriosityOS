# Curiosity OS

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.171-000000?style=flat-square&logo=threedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-Private-lightgrey?style=flat-square)

**Curiosity OS** is an interactive, AI-powered knowledge exploration engine designed to turn any question or topic into a structured, multi-sensory learning experience. Instead of returning a wall of text, it synthesizes explanations, analogies, hand-drawn mechanism sketches, etymologies, academic papers, books, videos, and geographic context into a single cohesive interface.

---

## Why Curiosity OS?

Traditional search engines give you links; standard chatbots give you generic paragraphs. Curiosity OS is built for **deep, non-linear curiosity**:

- **Structured Mental Models:** Every topic is broken down into a *Hook*, *Analogy*, *Step-by-Step Mechanism*, *Real-World Relevance ("In Your Life" / "So What")*, and *Key Takeaways*.
- **Multi-Source Grounding:** Combines Groq LLM synthesis with live, free knowledge APIs (Wikipedia, Wikidata, ConceptNet, arXiv, Open Library, Free Dictionary, Datamuse) so you can verify facts, read primary research, and explore related concepts.
- **Rabbit-Hole Navigation:** Click any highlighted term for instant etymology, jump to connected topics, or trace your exploration path with the built-in Rabbit Hole history.

---

## Key Features

### 1. Topic Deep-Dive Engine (`/topic/:slug`)
- **Depth Selector:** Adjust explanation complexity on the fly.
- **Mechanism Sketch & Steps:** Step-by-step breakdown paired with `roughjs` hand-drawn style diagrams.
- **Interactive Glossary & Etymology:** Highlighted key terms with instant etymology popups.
- **Rich Media & Primary Sources:**
  - Wikipedia & Wikidata summaries
  - Academic papers via **arXiv**
  - Book recommendations via **Open Library**
  - Curated **YouTube** videos & **Unsplash / Wikimedia Commons** imagery *(optional keys)*
  - Geographic context & maps

### 2. Domain Explorer (`/domain/:id`)
- Curated knowledge domains (e.g., *How Things Work*, *Natural Science*, *Living World*, etc.) with dedicated visual atmospheres, domain-specific themes, and seed topics.

### 3. Words & Etymology (`/words`)
- Dedicated word explorer powered by Free Dictionary, Datamuse, and Etymonline with `roughjs` card aesthetics.

### 4. Interactive Globe (`/globe`)
- Explore topics geographically using `d3-geo`, `topojson-client`, and `world-atlas`.

### 5. Customizable Skins & Atmosphere
- Built-in **Skin Switcher** and dynamic domain auras (`AtmosphereLayer`, `StarField`, `DomainAura`) for a tactile, distraction-free reading environment.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, React Router v7, Tailwind CSS v4 |
| **Build Tool** | Vite 8 |
| **3D & Visualization** | Three.js (`@react-three/fiber`, `@react-three/drei`), `d3-geo`, `topojson-client`, `world-atlas`, `roughjs` |
| **Icons** | `lucide-react` |
| **AI Synthesis** | Groq API |
| **Knowledge APIs** | Wikipedia, Wikidata, Wikimedia Commons, ConceptNet, Free Dictionary, Datamuse, Etymonline, Open Library, arXiv, YouTube Data API v3 *(optional)*, Unsplash *(optional)* |

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**
- A **Groq API Key** ([console.groq.com](https://console.groq.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/codewithadvi/CuriosityOS.git
   cd CuriosityOS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and add your API keys:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_GROQ_API_KEY=your_groq_api_key_here

   # Optional — all other knowledge APIs are free and keyless.
   # Leave blank to disable; the app falls back gracefully.
   VITE_YOUTUBE_API_KEY=your_youtube_data_api_v3_key_here
   VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

### Build for Production
```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── components/       # UI cards, sketches, glossary, media embeds, skin switcher
├── context/          # RabbitHoleProvider & SkinProvider
├── data/             # Curated domains, seed topics, and word lists
├── lib/
│   ├── api/          # Clients for arXiv, Wikipedia, Wikidata, ConceptNet, Open Library, etc.
│   ├── groq.js       # Groq LLM integration
│   └── store.js      # Local state & persistence helpers
├── pages/            # Home, Domain, Topic, Words, Globe
└── styles/           # Modular CSS (animations, atmospheres, domains, skins, typography)
```
