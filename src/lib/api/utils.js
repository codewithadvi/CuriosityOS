// Every connected-topics API is best-effort enrichment, never
// load-bearing — PRD §4.4 requires the app to degrade gracefully
// (e.g. ConceptNet returns nothing -> fall back to Groq's own
// connected_topics). So every client below resolves to `null`/`[]`
// on any failure or timeout instead of throwing.

export async function safeFetchJson(url, options = {}, timeoutMs = 6000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { ...options, signal: controller.signal })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function safeFetchText(url, options = {}, timeoutMs = 6000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { ...options, signal: controller.signal })
    if (!response.ok) return null
    return await response.text()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
