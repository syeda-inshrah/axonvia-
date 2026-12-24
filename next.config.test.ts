// next.config.test.ts
import { describe, expect, it } from 'vitest'
import sitemap from './app/sitemap'
import nextConfig from './next.config'

async function headersFor(source: string) {
  const rules = (await nextConfig.headers?.()) ?? []
  const rule = rules.find((r) => r.source === source)
  return Object.fromEntries((rule?.headers ?? []).map((h) => [h.key, h.value]))
}

describe('security headers', () => {
  it('sends the standard hardening headers on every route', async () => {
    const headers = await headersFor('/:path*')
    expect(headers['X-Content-Type-Options']).toBe('nosniff')
    expect(headers['X-Frame-Options']).toBe('DENY')
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['Strict-Transport-Security']).toMatch(/max-age=\d+/)
    expect(headers['Permissions-Policy']).toContain('camera=()')
  })

  it('sets a Content-Security-Policy that blocks framing, plugins, frames and foreign scripts', async () => {
    const csp = (await headersFor('/:path*'))['Content-Security-Policy']
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("frame-src 'none'")
    expect(csp).not.toMatch(/cal\.com/)
    expect(csp).not.toContain("'unsafe-eval'")
  })

  it('keeps the admin area out of search engines', async () => {
    expect((await headersFor('/admin/:path*'))['X-Robots-Tag']).toBe('noindex, nofollow')
  })

  it('does not advertise the framework', () => {
    expect(nextConfig.poweredByHeader).toBe(false)
  })
})

describe('redirects', () => {
  it.each([
    ['/ecommerce-ai-automation-4', '/ecommerce-ai-automation'],
    ['/ai-chatbots-1', '/ai-chatbots'],
    ['/ai-voice-agents-0', '/ai-voice-agents'],
    ['/ai-voice-agents-5', '/ai-voice-agents'],
    ['/ai-voice-agents-6', '/ai-voice-agents'],
  ])('redirects %s directly to its canonical sitemap page', async (source, destination) => {
    const rules = (await nextConfig.redirects?.()) ?? []
    expect(rules.filter(rule => rule.source === source)).toEqual([{ source, destination, permanent: true }])
    expect(rules.some(rule => rule.source === destination)).toBe(false)
    const paths = sitemap().map(entry => new URL(entry.url).pathname)
    expect(paths).toContain(destination)
    expect(paths).not.toContain(source)
  })


  it('sends the default Vercel domain to the canonical domain, keeping the path', async () => {
    const rules = (await nextConfig.redirects?.()) ?? []
    expect(rules).toContainEqual({
      source: '/:path*',
      has: [{ type: 'host', value: 'axonvia.vercel.app' }],
      destination: 'https://www.axonviaai.com/:path*',
      permanent: true,
    })
  })
})
