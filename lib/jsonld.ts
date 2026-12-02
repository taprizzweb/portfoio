import { SITE_URL, faqs, images, medals, profile, startup } from '@/lib/profile'

const personId = `${SITE_URL}/#person`
const taprizzId = `${SITE_URL}/taprizz#organization`

export const personNode = {
  '@type': 'Person',
  '@id': personId,
  name: profile.name,
  givenName: 'Saksham',
  familyName: 'Barnela',
  alternateName: ['Saksham Barnela Jaipur', 'Saksham Barnela Taprizz'],
  url: SITE_URL,
  image: `${SITE_URL}${images.ncc.src}`,
  description: profile.summary,
  disambiguatingDescription: profile.tagline,
  jobTitle: 'Founder of Taprizz',
  parent: { '@type': 'Person', name: profile.fatherName },
  homeLocation: { '@type': 'Place', name: `${profile.city}, ${profile.region}, India` },
  address: { '@type': 'PostalAddress', addressLocality: profile.city, addressRegion: profile.region, addressCountry: profile.country },
  worksFor: { '@id': taprizzId },
  alumniOf: { '@type': 'School', name: 'MPS International', address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: profile.country } },
  memberOf: [
    { '@type': 'Organization', name: 'National Cadet Corps (NCC), MPS International' },
    { '@type': 'Organization', name: 'MPS International Prefectorial Body' }
  ],
  knowsAbout: ['Entrepreneurship', 'Taekwondo', 'Muay Thai', 'NCC', 'Singing', 'Art', 'Hospitality technology', 'NFC and QR review systems'],
  award: [
    "Principal's Trophy, MPS International (2026-27)",
    'Best NCC Cadet, MPS International (2026-27)',
    'Highest medal achiever title in NCC, CATC-II (2023-24)',
    'Gold Medal, Taekwondo Nationals (2025-26)',
    'Bronze Medal, 7th Official Muay Thai Senior Nationals (2025-26)',
    'Silver Medal, Indian Taekwondo official junior state tournament (2026-27)',
    'Silver Medal, CBSE West Zone (2025-26)',
    'Bronze Medal, CBSE West Zone (2024-25)',
    'Gold Medal, 69th School Games District (2025-26)',
    'Gold Medal, solo singing (2023-24)'
  ],
  ...(profile.sameAs.length ? { sameAs: profile.sameAs } : {})
}

export const taprizzNode = {
  '@type': 'Organization',
  '@id': taprizzId,
  name: 'Taprizz',
  url: `${SITE_URL}/taprizz`,
  description: startup.intro,
  founder: { '@id': personId },
  areaServed: { '@type': 'City', name: 'Jaipur' },
  location: { '@type': 'Place', name: 'Jaipur, Rajasthan, India' },
  makesOffer: startup.products.map(p => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: p.name, description: `${p.forWho}. ${p.text}` }
  }))
}

export const websiteNode = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: profile.name,
  inLanguage: 'en-IN',
  about: { '@id': personId },
  publisher: { '@id': personId }
}

export const faqNode = {
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
}

export const crumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` }))
})

export const medalsNode = {
  '@type': 'ItemList',
  name: 'Saksham Barnela medals and results',
  itemListElement: medals.map((m, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `${m.result}, ${m.event} (${m.level} level, ${m.year})`
  }))
}

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })
