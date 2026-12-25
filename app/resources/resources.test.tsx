import { existsSync } from 'node:fs'
import { render, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { resources } from '@/lib/resources'
import { SITE_URL } from '@/lib/site'
import ResourcesPage from './page'
import ResourcePage, { generateMetadata, generateStaticParams } from './[slug]/page'

vi.mock('@/app/actions/contact', () => ({ submitContactForm: vi.fn() }))
vi.mock('@/app/actions/newsletter', () => ({ subscribeNewsletter: vi.fn() }))

describe('Resources', () => {
  it('lists all four static guides with unique search metadata', () => {
    const { container } = render(<ResourcesPage />)
    expect(generateStaticParams()).toEqual(resources.map(({ slug }) => ({ slug })))
    expect(container.querySelectorAll('main article')).toHaveLength(4)
    for (const field of ['path', 'title', 'description'] as const) {
      expect(new Set(resources.map(guide => guide[field])).size).toBe(4)
    }
    for (const guide of resources) expect(container.querySelector(`article a[href="${guide.path}"]`)).toBeTruthy()
  })

  it.each(resources)('renders and describes $slug', async guide => {
    const props = { params: Promise.resolve({ slug: guide.slug }) }
    const meta = await generateMetadata(props)
    expect(meta.alternates?.canonical).toBe(guide.path)
    expect(meta.openGraph.type).toBe('article')
    const { container } = render(await ResourcePage(props))
    const article = container.querySelector('article')!
    expect(within(article).getByRole('heading', { level: 1 })).toHaveTextContent(guide.headline)
    expect(article.querySelectorAll('figure img')).toHaveLength(2)
    for (const slide of guide.images) {
      expect(existsSync('public' + slide.image)).toBe(true)
      expect(within(article).getByAltText(slide.alt)).toBeInTheDocument()
    }
    for (const { path } of [guide.study, ...guide.services]) {
      expect(article.querySelector(`a[href="${path}"]`)).toBeTruthy()
      expect(existsSync('app' + path + '/page.tsx')).toBe(true)
    }
    expect(within(article).getByRole('link', { name: /free automation audit/i })).toHaveAttribute('href', '#final-cta')
    expect(container.querySelector('#final-cta form')).toBeTruthy()
    const schema = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!)
    expect(schema['@graph']).toContainEqual(expect.objectContaining({
      '@type': 'Article', headline: guide.headline, url: SITE_URL + guide.path,
    }))
    const crumbs = schema['@graph'].find((node: { '@type': string }) => node['@type'] === 'BreadcrumbList')
    expect(crumbs.itemListElement.at(-1).item).toBe(SITE_URL + guide.path)
  })
})
