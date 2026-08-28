// Etymonline has no public API — it's deep-link-only, per DESIGN.md.
export function etymonlineUrl(word) {
  return `https://www.etymonline.com/word/${encodeURIComponent(word.toLowerCase().trim())}`
}
