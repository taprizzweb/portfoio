import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { SITE_URL, profile } from '@/lib/profile'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

const title = `${profile.name}: ${profile.headline}`
const description = `${profile.name} (son of ${profile.fatherName}) from ${profile.city}: founder of Taprizz, Gold at Taekwondo Nationals, Bronze at Muay Thai Senior Nationals, Sports Captain and NCC Best Cadet at MPS International.`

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
    'Saksham Barnela Taprizz',
    'Taprizz founder',
    'Padharoso',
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
  // Google Search Console HTML-tag verification (a public token, not a secret). Override with GOOGLE_SITE_VERIFICATION.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION ?? 'NDFEFpeXb1eEN5HrTdk0rR0YBCcH1WTCfS5gcOj27xs' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title,
    description,
    locale: 'en_IN',
    firstName: 'Saksham',
    lastName: 'Barnela',
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
}

export const viewport: Viewport = { themeColor: '#0a0a0a', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en-IN' className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <body className='flex min-h-full flex-col'>{children}</body>
    </html>
  )
}
