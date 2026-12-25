// app/landing-pages.test.tsx
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import VoicePage, { metadata as voiceMeta } from './ai-voice-agents/page'
import ChatbotsPage, { metadata as chatbotsMeta } from './ai-chatbots/page'
import RealEstatePage, { metadata as realEstateMeta } from './real-estate-ai-automation/page'
import ServicesPage, { metadata as servicesMeta } from './services/page'
import ClinicsPage, { metadata as clinicsMeta } from './clinics-med-spas-ai-automation/page'
import CoachesPage, { metadata as coachesMeta } from './coaches-consultants-ai-automation/page'
import AgencyPage, { metadata as agencyMeta } from './agency-ai-automation/page'
import EcommercePage, { metadata as ecommerceMeta } from './ecommerce-ai-automation/page'
import HomeServicesPage, { metadata as homeServicesMeta } from './home-services-ai-automation/page'
import { industryLandingPages, landingPages } from '@/lib/landing-pages'
import { industryPages, services } from '@/lib/site'

vi.mock('@/app/actions/contact', () => ({ submitContactForm: vi.fn() }))
vi.mock('@/app/actions/newsletter', () => ({ subscribeNewsletter: vi.fn() }))

const PAGES = [
  ['/ai-voice-agents', VoicePage, voiceMeta, /AI voice agents/],
  ['/ai-chatbots', ChatbotsPage, chatbotsMeta, /AI chatbots/],
  ['/real-estate-ai-automation', RealEstatePage, realEstateMeta, /AI automation for real estate agents/],
  ['/services', ServicesPage, servicesMeta, /AI automation services/],
  ['/clinics-med-spas-ai-automation', ClinicsPage, clinicsMeta, /AI automation for clinics and med spas/],
  ['/coaches-consultants-ai-automation', CoachesPage, coachesMeta, /AI automation for coaches and consultants/],
  ['/agency-ai-automation', AgencyPage, agencyMeta, /AI automation for agencies/],
  ['/ecommerce-ai-automation', EcommercePage, ecommerceMeta, /E-commerce AI automation/],
  ['/home-services-ai-automation', HomeServicesPage, homeServicesMeta, /Home services AI automation/],
] as const

const NEW_INDUSTRY_PAGES = [ClinicsPage, CoachesPage, AgencyPage, EcommercePage, HomeServicesPage]

function graph(container: HTMLElement) {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent!)).flatMap(
    (d) => d['@graph'] ?? [d]
  )
}

describe.each(PAGES)('%s', (path, Page, meta, h1) => {
  it('has one keyword-led H1, a breadcrumb, the contact form and navigation back to the homepage sections', () => {
    const { container } = render(<Page />)
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(h1)
    expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(container.querySelector('#final-cta form')).not.toBeNull()
    expect(within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about')
  })

  it('has its own canonical URL, a title under 60 characters with the brand, and a description under 160', () => {
    expect(meta.alternates?.canonical).toBe(path)
    expect(`${meta.title} | Axonvia`.length).toBeLessThanOrEqual(60)
    expect(String(meta.description).length).toBeLessThanOrEqual(160)
    expect(meta.openGraph).toMatchObject({ url: path, images: [{ url: '/opengraph-image' }] })
  })

  it('publishes FAQPage data for exactly the questions shown, and a breadcrumb ending at this page', () => {
    const { container } = render(<Page />)
    const nodes = graph(container)
    const faq = nodes.find((n) => n['@type'] === 'FAQPage')
    const shown = within(container.querySelector('#faq') as HTMLElement).getAllByRole('button').map((b) => b.textContent)
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(shown)
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList').itemListElement
    expect(crumbs.at(-1).item).toBe(`https://www.axonviaai.com${path}`)
  })

  it('makes no unconfirmed claims: no prices, percentages, working hours or testimonials', () => {
    const { container } = render(<Page />)
    const text = container.querySelector('main')!.textContent!
    expect(text).not.toMatch(/\$\s?\d|\d+\s?%|\b\d{1,2}\s?(am|pm)\b|testimonial|trusted by|clients served/i)
  })
})

describe('targeted landing pages', () => {
  it.each([
    [VoicePage, voiceMeta, 'AI appointment booking automation', []],
    [ChatbotsPage, chatbotsMeta, 'AI chatbot for real estate agents', ['aurel-estates', 'velora-commerce']],
    [RealEstatePage, realEstateMeta, 'Real estate lead follow-up automation', ['aurel-estates']],
    [EcommercePage, ecommerceMeta, 'AI customer support for online stores', ['velora-commerce']],
  ] as const)('connects %s to the relevant service topics and demos', (Page, meta, heading, demos) => {
    const { container } = render(<Page />)
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    expect(meta.twitter).toMatchObject({ images: [{ alt: expect.stringContaining('Axonvia') }] })
    expect(graph(container).find(node => node['@type'] === 'Service').serviceType).toContainEqual(expect.any(String))
    for (const demo of demos) {
      expect(container.querySelector(`main a[href="/portfolio/${demo}"]`)).toHaveTextContent(/demo/i)
    }
  })
})

describe('solution pages', () => {
  it('describe a Service provided by Axonvia, serving the United States and worldwide', () => {
    for (const Page of [VoicePage, ChatbotsPage, RealEstatePage, ...NEW_INDUSTRY_PAGES]) {
      const { container, unmount } = render(<Page />)
      const service = graph(container).find((n) => n['@type'] === 'Service')
      expect(service.provider['@id']).toBe('https://www.axonviaai.com/#organization')
      expect(service.areaServed).toEqual([{ '@type': 'Country', name: 'United States' }, 'Worldwide'])
      unmount()
    }
  })

  it('label the hero conversation as an illustrative example', () => {
    render(<VoicePage />)
    expect(screen.getByText(/Illustrative example; names and details are fictional/)).toBeInTheDocument()
  })

  it('link to the other solution pages, the services hub and every industry page', () => {
    render(<ChatbotsPage />)
    const related = screen.getByRole('heading', { name: 'Related services' }).closest('section')!
    expect(Array.from(related.querySelectorAll('a'), (a) => a.getAttribute('href'))).toEqual([
      '/ai-voice-agents',
      '/services',
      ...industryPages.map(({ path }) => path),
    ])
  })

  it('link an industry page to the services and the other five industries, not to itself', () => {
    render(<ClinicsPage />)
    const related = screen.getByRole('heading', { name: 'Related services' }).closest('section')!
    const hrefs = Array.from(related.querySelectorAll('a'), (a) => a.getAttribute('href'))
    expect(hrefs).toEqual(['/ai-voice-agents', '/ai-chatbots', '/services', ...industryPages.map(({ path }) => path).filter((p) => p !== '/clinics-med-spas-ai-automation')])
  })

  it('have a unique path, title, description and H1 each', () => {
    for (const key of ['path', 'metaTitle', 'description', 'h1'] as const) {
      expect(new Set(landingPages.map((page) => page[key])).size, key).toBe(landingPages.length)
    }
  })
})

describe('industry pages', () => {
  it('match the homepage industry cards one to one, in order', () => {
    expect(industryLandingPages.map((page) => page.path)).toEqual(industryPages.map(({ path }) => path))
  })

  it.each(NEW_INDUSTRY_PAGES.map((Page, i) => [industryLandingPages.filter((p) => p.path !== '/real-estate-ai-automation')[i].path, Page]))(
    '%s shows pain points, AI solutions, example workflows, benefits, FAQs and a working contact CTA',
    (_path, Page) => {
      const { container } = render(<Page />)
      for (const id of ['pain-points-title', 'features-title', 'workflows-title', 'steps-title', 'benefits-title', 'faq-title']) {
        expect(container.querySelector(`#${id}`), id).not.toBeNull()
      }
      expect(screen.getByText(/Illustrative example; names and details are fictional/)).toBeInTheDocument()
      // Every booking button scrolls to the contact form on the same page.
      for (const link of screen.getAllByRole('link', { name: /audit/i })) expect(link).toHaveAttribute('href', '#final-cta')
      const service = graph(container).find((n) => n['@type'] === 'Service')
      expect(service.audience['@type']).toBe('BusinessAudience')
    }
  )

  it('keep the clinic page free of medical advice and compliance claims', () => {
    render(<ClinicsPage />)
    expect(screen.getByRole('button', { name: 'Will the assistant give medical advice?' })).toBeInTheDocument()
    const clinics = industryLandingPages[0]
    const copy = JSON.stringify(clinics)
    expect(clinics.faqs.find(([q]) => /medical advice/.test(q))![1]).toMatch(/^No\./)
    expect(copy).not.toMatch(/HIPAA[- ]compliant|fully compliant|guarantee|diagnos/i)
  })
})

describe('services hub', () => {
  it('links every solution page and gives each core service an anchor the footer links to', () => {
    const { container } = render(<ServicesPage />)
    for (const { slug, title, description } of services) {
      const card = container.querySelector(`#all-services li#${slug}`)
      expect(card).toHaveTextContent(title)
      expect(card).toHaveTextContent(description)
      expect(card?.querySelector('a[href="#final-cta"]')).not.toBeNull()
    }
    for (const path of ['/ai-voice-agents', '/ai-chatbots', ...industryPages.map((industry) => industry.path)]) {
      expect(container.querySelector(`main a[href="${path}"]`)).not.toBeNull()
    }
    for (const slug of ['process-automation', 'lead-management', 'ai-agents', 'custom-software', 'integration']) {
      expect(container.querySelector(`#${slug}`)).not.toBeNull()
    }
  })
})
