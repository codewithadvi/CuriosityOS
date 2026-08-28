// Wikidata — structured facts (population, founding date, area...)
// shown as data chips. Free, keyless. Deliberately reads only a
// small whitelist of scalar (date/quantity) claims — resolving
// entity-valued claims would need a second label lookup per claim,
// which isn't worth it for a handful of "atmosphere" data chips.
import { safeFetchJson } from './utils'

const PROPERTY_LABELS = {
  P1082: 'Population',
  P2046: 'Area (km²)',
  P571: 'Founded',
  P569: 'Born',
  P570: 'Died',
  P2044: 'Elevation (m)',
  P2250: 'Life expectancy',
}

function formatValue(propertyId, snak) {
  const value = snak?.datavalue?.value
  if (!value) return null

  if (value.time) {
    // "+1947-08-15T00:00:00Z" -> "1947" or "1947-08-15"
    const match = /^[+-](\d{4})-(\d{2})-(\d{2})/.exec(value.time)
    if (!match) return null
    const [, year, month, day] = match
    if (snak.datavalue.value.precision <= 9) return year
    return `${year}-${month}-${day}`
  }

  if (value.amount) {
    const amount = Number(value.amount)
    if (Number.isNaN(amount)) return null
    return amount.toLocaleString('en-IN')
  }

  return null
}

export async function getFacts(topic) {
  const search = await safeFetchJson(
    `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(
      topic
    )}&language=en&format=json&origin=*&limit=1&type=item`
  )
  const entityId = search?.search?.[0]?.id
  if (!entityId) return null

  const entityData = await safeFetchJson(
    `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${entityId}&languages=en&format=json&origin=*&props=claims|descriptions`
  )
  const entity = entityData?.entities?.[entityId]
  if (!entity) return null

  const chips = []
  for (const [propertyId, label] of Object.entries(PROPERTY_LABELS)) {
    const claim = entity.claims?.[propertyId]?.[0]?.mainsnak
    if (!claim) continue
    const value = formatValue(propertyId, claim)
    if (value) chips.push({ label, value })
  }

  // P625 = coordinate location — powers the geography MapCard.
  const coordValue = entity.claims?.P625?.[0]?.mainsnak?.datavalue?.value
  const coordinates =
    coordValue && typeof coordValue.latitude === 'number' && typeof coordValue.longitude === 'number'
      ? { lat: coordValue.latitude, lon: coordValue.longitude }
      : null

  return {
    description: entity.descriptions?.en?.value ?? null,
    chips,
    coordinates,
  }
}
