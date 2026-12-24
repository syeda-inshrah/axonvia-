import type { NextConfig } from 'next'
import { SITE_URL } from './lib/site'

const isDev = process.env.NODE_ENV === 'development'

// No nonces: the site has no user-generated script, and nonce-based CSP would force every page to render
// dynamically. 'unsafe-inline' scripts are needed for Next's inline bootstrap without nonces.
// img-src allows any https host because testimonial avatars are CMS-supplied URLs.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The project's default Vercel domain serves the same site; send it to the canonical domain so search engines
  // index one copy. Preview deployments (other *.vercel.app hosts) are not affected.
  async redirects() {
    return [
      { source: '/ecommerce-ai-automation-4', destination: '/ecommerce-ai-automation', permanent: true },
      { source: '/ai-chatbots-1', destination: '/ai-chatbots', permanent: true },
      { source: '/ai-voice-agents-0', destination: '/ai-voice-agents', permanent: true },
      { source: '/ai-voice-agents-5', destination: '/ai-voice-agents', permanent: true },
      { source: '/ai-voice-agents-6', destination: '/ai-voice-agents', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'axonvia.vercel.app' }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
}

export default nextConfig
