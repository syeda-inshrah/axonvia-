import { resources, resourcesPage } from '@/lib/resources'
import { caseStudies, portfolioPage } from '@/lib/case-studies'
import type { MetadataRoute } from 'next'
import { industryPages, siteConfig, solutionPages } from '@/lib/site'

// Only public, indexable pages. /admin and /newsletter/unsubscribe are excluded (and disallowed in robots.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteConfig.url}/services`, changeFrequency: 'monthly', priority: 0.9 },
    ...[...solutionPages, ...industryPages].map(({ path }) => ({ url: `${siteConfig.url}${path}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...[portfolioPage, ...caseStudies].map(({ path }) => ({ url: siteConfig.url + path })),
    ...[resourcesPage, ...resources].map(({ path }) => ({ url: siteConfig.url + path })),
    { url: `${siteConfig.url}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteConfig.url}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
