import { publicProperties } from '../data/publicProperties'

export function filterProperties(properties, filters) {
  const {
    search = '',
    city = 'all',
    area = 'all',
    type = 'all',
    minPrice = 0,
    maxPrice = Infinity,
    bedrooms = 'all',
    bathrooms = 'all',
    sort = 'newest',
  } = filters

  let result = [...properties]

  const q = search.toLowerCase().trim()
  if (q) {
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }

  if (city !== 'all') result = result.filter((p) => p.city === city)
  if (area !== 'all') result = result.filter((p) => p.area === area)
  if (type !== 'all') result = result.filter((p) => p.type === type)
  if (bedrooms !== 'all') result = result.filter((p) => p.bedrooms >= Number(bedrooms))
  if (bathrooms !== 'all') result = result.filter((p) => p.bathrooms >= Number(bathrooms))
  result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice)

  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'beds':
      result.sort((a, b) => b.bedrooms - a.bedrooms)
      break
    default:
      result.sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt))
  }

  return result
}

export function matchPropertiesFromQuery(query) {
  const q = query.toLowerCase()

  return publicProperties.filter((p) => {
    const text = `${p.title} ${p.city} ${p.area} ${p.location} ${p.type} ${p.areaSize}`.toLowerCase()
    const priceMatch =
      (q.includes('under') || q.includes('below')) &&
      extractMaxPrice(q) > 0
        ? p.price <= extractMaxPrice(q)
        : true

    const locationMatch =
      (q.includes('dha') && p.area.toLowerCase().includes('dha')) ||
      (q.includes('gulberg') && p.area.toLowerCase().includes('gulberg')) ||
      (q.includes('bahria') && p.area.toLowerCase().includes('bahria')) ||
      (q.includes('miami') && p.city.toLowerCase().includes('miami')) ||
      (q.includes('beverly') && p.area.toLowerCase().includes('beverly')) ||
      (q.includes('manhattan') || q.includes('new york')) && p.city.toLowerCase().includes('new york') ||
      (q.includes('dubai') && p.city.toLowerCase().includes('dubai')) ||
      (q.includes('london') && p.city.toLowerCase().includes('london')) ||
      (!q.includes('dha') && !q.includes('gulberg') && !q.includes('bahria') && !q.includes('miami') && !q.includes('beverly') && !q.includes('dubai') && !q.includes('london') && !q.includes('new york'))

    const typeMatch =
      (q.includes('apartment') && p.type === 'Apartment') ||
      (q.includes('villa') && p.type === 'Villa') ||
      (q.includes('house') && p.type === 'House') ||
      (!q.includes('apartment') && !q.includes('villa') && !q.includes('house'))

    const marlaMatch =
      q.includes('10 marla') ? p.areaSize.includes('10 Marla') :
      q.includes('5 marla') ? p.areaSize.toLowerCase().includes('5 marla') :
      true

    return locationMatch && typeMatch && marlaMatch && priceMatch && p.status === 'Available'
  }).slice(0, 5)
}

function extractMaxPrice(q) {
  const crore = q.match(/(\d+(?:\.\d+)?)\s*crore/)
  if (crore) return Number(crore[1]) * 10000000
  const lac = q.match(/(\d+(?:\.\d+)?)\s*lac/)
  if (lac) return Number(lac[1]) * 100000
  const m = q.match(/under\s*\$?(\d+(?:\.\d+)?)\s*m/i)
  if (m) return Number(m[1]) * 1000000
  return 0
}
