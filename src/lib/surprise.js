import { DOMAINS } from '../data/domains'
import { getState } from './store'

// Pull a topic the user has not seen yet, spread across domains. Falls
// back to any seed topic once everything has been visited.
export function surpriseTopic() {
  const seen = new Set(getState().history.map((h) => h.slug))
  const pool = DOMAINS.flatMap((d) => d.seedTopics)
  const fresh = pool.filter((t) => !seen.has(t.toLowerCase().trim()))
  const from = fresh.length ? fresh : pool
  return from[Math.floor(Math.random() * from.length)]
}
