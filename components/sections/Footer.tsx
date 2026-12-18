import Link from 'next/link'
import { BookingButton } from '@/components/ui/BookingButton'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { FooterReveal } from '@/components/motion/FooterReveal'
import { NewsletterForm } from '@/components/NewsletterForm'
import { Logo } from '@/components/ui/Logo'
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from '@/components/ui/SocialIcons'
import { industryPages, services, siteConfig, solutionPages } from '@/lib/site'
import { sectionLinks } from '@/components/sections/section-links'

// Every service, solution and industry page, so each page of the site links to all of them.
const serviceLinks = [
  ...solutionPages.map(({ path, label }) => ({ href: path, label })),
  ...services.map((service) => ({ href: `/services#${service.slug}`, label: service.title })),
  { href: '/services', label: 'All services' },
]

const industryLinks = industryPages.map(({ path, label }) => ({ href: path, label }))

const socialLinks = [
  { href: siteConfig.social.instagram, label: 'Axonvia on Instagram', Icon: InstagramIcon },
  { href: siteConfig.social.facebook, label: 'Axonvia on Facebook', Icon: FacebookIcon },
  { href: siteConfig.social.x, label: 'Axonvia on X', Icon: XIcon },
  { href: siteConfig.social.linkedin, label: 'Axonvia founder on LinkedIn', Icon: LinkedInIcon },
]

const linkClasses = 'link-underline w-fit hover:text-[var(--text-primary)]'

export function Footer({ home = true }: { home?: boolean }) {
  return (
    <footer className="px-5 md:px-10 pt-8 pb-28">
      <FooterReveal>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.7fr_1.3fr_1fr_1.4fr] xl:grid-cols-[1.3fr_0.7fr_1.1fr_0.9fr_1.1fr] gap-10 lg:gap-8 xl:gap-10">
          {/* Below xl the brand and newsletter take a row of their own, so the four link columns have room. */}
          <div data-footer-col className="md:col-span-2 lg:col-span-4 lg:max-w-[28rem] xl:col-span-1">
            <p className="flex items-center gap-2.5 font-semibold text-[var(--text-primary)]">
              <Logo className="h-6 w-6" />
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{siteConfig.tagline}</p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--rule-strong)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold text-[var(--text-primary)]">Stay in the loop</h3>
            <p className="mt-1 mb-3 text-sm text-[var(--text-muted)]">Occasional updates from Axonvia. No spam.</p>
            <NewsletterForm />
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Unsubscribe any time. See our{' '}
              <Link href="/privacy" className="link-underline hover:text-[var(--text-primary)]">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div data-footer-col>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Navigate</h3>
            <nav aria-label="Footer" className="mt-3 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              {sectionLinks(home).map((link) => (
                <Link key={link.label} href={link.href} className={linkClasses}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div data-footer-col>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Services</h3>
            <nav aria-label="Services" className="mt-3 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              {serviceLinks.map(({ href, label }) => (
                <Link key={href} href={href} className={linkClasses}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div data-footer-col>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Industries</h3>
            <nav aria-label="Industries" className="mt-3 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              {industryLinks.map(({ href, label }) => (
                <Link key={href} href={href} className={linkClasses}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div data-footer-col>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Contact</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
              <a href={`mailto:${siteConfig.contactEmail}`} className={linkClasses}>
                {siteConfig.contactEmail}
              </a>
              <span>
                {siteConfig.location}
                <br />
                {siteConfig.serviceArea}
              </span>
              <MagneticButton className="mt-2 w-fit" strength={0.2}>
                <BookingButton variant="secondary" className="w-fit whitespace-nowrap">
                  Book a Free Automation Audit
                </BookingButton>
              </MagneticButton>
            </div>
          </div>
        </div>

        <div data-footer-col className="mt-14 border-t border-[var(--rule)] pt-6 max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>© 2026 Axonvia. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className={linkClasses}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClasses}>
              Terms of Service
            </Link>
          </div>
        </div>
      </FooterReveal>
    </footer>
  )
}
