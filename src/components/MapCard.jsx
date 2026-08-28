import { useEffect, useState } from 'react'
import { getFacts } from '../lib/api/wikidata'

// Geography topics only — embeds a real OpenStreetMap view centered
// on the place, using coordinates pulled from Wikidata. Free,
// keyless: OSM's embed endpoint needs no API key.
export default function MapCard({ topic, domain }) {
  const [coordinates, setCoordinates] = useState(null)

  useEffect(() => {
    let cancelled = false
    setCoordinates(null)
    if (domain !== 'earth_geography') return
    getFacts(topic).then((result) => {
      if (!cancelled) setCoordinates(result?.coordinates ?? null)
    })
    return () => {
      cancelled = true
    }
  }, [topic, domain])

  if (!coordinates) return null

  const { lat, lon } = coordinates
  const delta = 2
  const bbox = [lon - delta, lat - delta, lon + delta, lat + delta].join(',')
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&marker=${lat},${lon}&layer=mapnik`

  return (
    <div className="reveal rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)', height: 260 }}>
      <iframe src={src} title={`Map of ${topic}`} style={{ width: '100%', height: '100%', border: 0 }} loading="lazy" />
    </div>
  )
}
