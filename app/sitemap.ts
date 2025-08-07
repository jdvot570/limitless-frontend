import { MetadataRoute } from 'next'

const locales = ['en', 'fr', 'nl'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://limitless.today'
  const lastModified = new Date()
  
  // Generate URLs for each locale
  const localeUrls: MetadataRoute.Sitemap = locales.flatMap(locale => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: `${baseUrl}/en`,
          fr: `${baseUrl}/fr`, 
          nl: `${baseUrl}/nl`,
        }
      }
    }
  ])

  // Add root redirect (handled by middleware)
  const rootUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly', 
      priority: 1,
      alternates: {
        languages: {
          en: `${baseUrl}/en`,
          fr: `${baseUrl}/fr`,
          nl: `${baseUrl}/nl`,
        }
      }
    }
  ]

  // Add static pages for each locale
  const staticPages = ['privacy-policy', 'terms-conditions']
  const staticUrls: MetadataRoute.Sitemap = locales.flatMap(locale =>
    staticPages.map(page => ({
      url: `${baseUrl}/${locale}/${page}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
      alternates: {
        languages: {
          en: `${baseUrl}/en/${page}`,
          fr: `${baseUrl}/fr/${page}`,
          nl: `${baseUrl}/nl/${page}`,
        }
      }
    }))
  )

  return [...rootUrls, ...localeUrls, ...staticUrls]
}