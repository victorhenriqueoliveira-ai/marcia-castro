import type { MetadataRoute } from 'next'
import { getAllPropertySlugs, SITE_URL } from '@/lib/properties'

export default function sitemap(): MetadataRoute.Sitemap {
  const propertyPages = getAllPropertySlugs().map((slug) => ({
    url: `${SITE_URL}/imoveis/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/imoveis`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...propertyPages,
  ]
}
