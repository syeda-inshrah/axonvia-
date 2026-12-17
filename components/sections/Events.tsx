import { CalendarDays, Mail } from 'lucide-react'
import { Section } from '@/components/ui/SectionHeader'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { siteConfig } from '@/lib/site'

/** An open invitation for events and collaborations. No past partnerships are listed until there are real ones. */
export function Events() {
  return (
    <Section labelledBy="events-title">
      <div
        data-reveal
        className="grid grid-cols-1 gap-8 rounded-[2rem] border border-[var(--rule)] bg-[var(--bg-card)] p-8 shadow-[var(--shadow-card)] md:p-12 lg:grid-cols-12 lg:items-center lg:gap-10"
      >
        <div className="lg:col-span-7">
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--accent-purple)]">
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
            Events &amp; collaborations
          </p>
          <h2
            id="events-title"
            className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--text-primary)]"
          >
            Hosting an event or building something together?
          </h2>
          <p className="mt-4 max-w-[36rem] text-[var(--text-secondary)]">
            We&apos;re open to business partnerships, technology events, talks and hands-on workshops on practical AI
            automation for business owners, communities and teams. Tell us what you have in mind.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <a href="#final-cta" className={buttonClasses('primary', 'large')}>
            Get in touch
          </a>
          <a
            href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent('Event or collaboration')}`}
            className={buttonClasses('secondary', 'large', 'gap-2')}
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Email us
          </a>
        </div>
      </div>
    </Section>
  )
}
