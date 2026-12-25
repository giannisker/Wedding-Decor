// Address suggestions inside Greece, from Photon (OpenStreetMap data, no key needed).

export interface Address {
  street: string
  /** Empty when only the municipality is known, so the customer fills it in. */
  city: string
  postcode: string
  /** Town or municipality, postcode and regional unit, to tell apart streets with the same name. */
  details: string
}

interface PhotonPlace {
  countrycode?: string
  type?: string
  name?: string
  street?: string
  housenumber?: string
  postcode?: string
  city?: string
  district?: string
  county?: string
}

const ADMIN_NAME = /^(Δημοτική Ενότητα|Δήμος|Κοινότητα|κ\.|\d)/

/** The plain town name, not an administrative one such as "Δήμος Κηφισιάς". */
const cityOf = (place: PhotonPlace) =>
  [place.city, place.district].find((n) => n && !ADMIN_NAME.test(n)) ?? ''

function toAddress(place: PhotonPlace): Address | null {
  const isStreet = place.type === 'street' && place.name
  const isHouse = place.street && place.housenumber
  if (place.countrycode !== 'GR' || !(isStreet || isHouse)) return null
  const city = cityOf(place)
  const region = place.county?.replace('Περιφερειακή Ενότητα', 'Π.Ε.')
  return {
    street: isHouse ? `${place.street} ${place.housenumber}` : place.name!,
    city,
    postcode: place.postcode ?? '',
    details: [city || place.city, place.postcode, region].filter(Boolean).join(', '),
  }
}

export async function searchAddresses(text: string, signal: AbortSignal): Promise<Address[]> {
  const query = new URLSearchParams({ q: text, limit: '10', lang: 'default', countrycode: 'GR', bbox: '19.2,34.7,29.8,41.9' })
  query.append('layer', 'street')
  query.append('layer', 'house')
  const response = await fetch(`https://photon.komoot.io/api/?${query}`, { signal })
  if (!response.ok) throw new Error(`Address search failed: ${response.status}`)
  const { features } = (await response.json()) as { features: { properties: PhotonPlace }[] }
  const found = features.map((f) => toAddress(f.properties)).filter((a): a is Address => a !== null)
  const key = (a: Address) => `${a.street}|${a.details}`
  return found.filter((a, i) => found.findIndex((b) => key(b) === key(a)) === i).slice(0, 5)
}
