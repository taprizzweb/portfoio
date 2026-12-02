import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/profile'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = '2026-12-02'
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/awards`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/sports`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/taprizz`, lastModified, changeFrequency: 'monthly', priority: 0.8 }
  ]
}
