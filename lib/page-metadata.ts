import type { Metadata } from 'next'
import type { LandingPageContent } from '@/lib/landing-pages'
import { siteConfig } from '@/lib/site'

/**
 * Complete metadata for a page other than the homepage: title (the layout adds " | Axonvia"), description,
 * canonical URL, and Open Graph / X cards with the shared share image. Setting openGraph on a page replaces the
 * layout's, so the image and X card are restated here rather than lost.
 */
export function pageMetadata({ title, description, path, imageAlt }: {
  title: string
  description: string
  path: string
  imageAlt?: string
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      type: 'website',
      locale: 'en_US',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: imageAlt ?? `${siteConfig.name}: ${siteConfig.tagline}` }],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.xHandle,
      title: fullTitle,
      description,
      images: imageAlt ? [{ url: '/twitter-image', alt: imageAlt }] : ['/twitter-image'],
    },
  }
}

export function landingPageMetadata(page: LandingPageContent) {
  return pageMetadata({
    title: page.metaTitle,
    description: page.description,
    path: page.path,
    imageAlt: `${siteConfig.name} logo and “${siteConfig.tagline}” above a list of services including workflow automation, lead management and AI agents.`,
  })
}
