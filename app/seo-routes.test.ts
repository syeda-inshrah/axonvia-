// app/seo-routes.test.ts
import { describe, expect, it } from 'vitest'
import robots from './robots'
import sitemap from './sitemap'

describe('robots.txt', () => {
  it('keeps crawlers out of the admin area and the unsubscribe page, and points at the production sitemap', () => {
    const rules = robots()
    const rule = Array.isArray(rules.rules) ? rules.rules[0] : rules.rules
    expect(rule.disallow).toEqual(expect.arrayContaining(['/admin', '/newsletter/unsubscribe']))
    expect(rules.sitemap).toBe('https://www.axonviaai.com/sitemap.xml')
  })
})

describe('sitemap.xml', () => {
  it('lists exactly the public pages as canonical URLs on SITE_URL', () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      'https://www.axonviaai.com/',
      'https://www.axonviaai.com/services',
      'https://www.axonviaai.com/ai-voice-agents',
      'https://www.axonviaai.com/ai-chatbots',
      'https://www.axonviaai.com/clinics-med-spas-ai-automation',
      'https://www.axonviaai.com/real-estate-ai-automation',
      'https://www.axonviaai.com/coaches-consultants-ai-automation',
      'https://www.axonviaai.com/agency-ai-automation',
      'https://www.axonviaai.com/ecommerce-ai-automation',
      'https://www.axonviaai.com/home-services-ai-automation',
      'https://www.axonviaai.com/portfolio',
      'https://www.axonviaai.com/portfolio/aurel-estates',
      'https://www.axonviaai.com/portfolio/velora-commerce',
      'https://www.axonviaai.com/resources',
      'https://www.axonviaai.com/resources/real-estate-lead-follow-up-automation',
      'https://www.axonviaai.com/resources/ai-chatbots-for-ecommerce',
      'https://www.axonviaai.com/resources/ai-receptionists-for-small-businesses',
      'https://www.axonviaai.com/resources/automated-property-viewing-appointments',
      'https://www.axonviaai.com/privacy',
      'https://www.axonviaai.com/terms',
    ])
  })

  it('never lists localhost, the old Vercel address, admin or unsubscribe pages', () => {
    for (const { url } of sitemap()) expect(url).not.toMatch(/localhost|vercel\.app|\/admin|unsubscribe|#/)
  })
})
