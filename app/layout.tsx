import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { SITE_URL, profile, images, faqs } from '@/lib/profile'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

const title = `${profile.name} | Young Entrepreneur & National Athlete from Jaipur`
const description = `${profile.name}, son of ${profile.fatherName}, is a young personality from ${profile.city}: entrepreneur, national-level Taekwondo & Muay Thai athlete, NCC best cadet, singer and artist at ${profile.school}.`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    'Saksham Barnela',
    'Saksham Barnela Jaipur',
    'Saksham Barnela MPS International',
    'Saksham Barnela son of Govind Sharma',
    'Saksham Barnela Taekwondo',
    'Saksham Barnela Muay Thai',
    'Saksham Barnela NCC',
    'Saksham Barnela entrepreneur',
    'young entrepreneur Jaipur',
    'national athlete Jaipur'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title,
    description,
    locale: 'en_IN',
    firstName: 'Saksham',
    lastName: 'Barnela',
    images: [{ url: images.ncc.src, width: images.ncc.w, height: images.ncc.h, alt: images.ncc.alt }]
  },
  twitter: { card: 'summary_large_image', title, description, images: [images.ncc.src] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
}

export const viewport: Viewport = { themeColor: '#0a0a0a', colorScheme: 'dark' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profile.name,
      givenName: 'Saksham',
      familyName: 'Barnela',
      url: SITE_URL,
      image: `${SITE_URL}${images.ncc.src}`,
      description: profile.summary,
      jobTitle: 'Entrepreneur, Athlete and Student',
      parent: { '@type': 'Person', name: profile.fatherName },
      homeLocation: { '@type': 'Place', name: `${profile.city}, ${profile.region}, India` },
      address: { '@type': 'PostalAddress', addressLocality: profile.city, addressRegion: profile.region, addressCountry: profile.country },
      alumniOf: { '@type': 'School', name: 'MPS International', address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: profile.country } },
      knowsAbout: ['Entrepreneurship', 'Taekwondo', 'Muay Thai', 'NCC', 'Singing', 'Art', 'Hospitality technology'],
      award: [
        "Principal's Trophy, MPS International (2026-27)",
        'Best NCC Cadet, MPS International (2026-27)',
        'Gold Medal, Taekwondo Nationals (2025-26)',
        'Bronze Medal, 7th Official Muay Thai Senior Nationals (2025-26)',
        'Silver Medal, Indian Taekwondo official junior state tournament (2026-27)',
        'Silver Medal, CBSE West Zone tournament (2025-26)'
      ]
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: profile.name, inLanguage: 'en-IN', about: { '@id': `${SITE_URL}/#person` } },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: title,
      mainEntity: { '@id': `${SITE_URL}/#person` },
      isPartOf: { '@id': `${SITE_URL}/#website` }
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ]
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en-IN' className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <head>
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </head>
      <body className='flex min-h-full flex-col'>{children}</body>
    </html>
  )
}
