import { Bot, Inbox, LayoutDashboard, Network, Workflow, type LucideIcon } from 'lucide-react'
import { BookingButton } from '@/components/ui/BookingButton'
import { TiltCard } from '@/components/ui/TiltCard'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { services } from '@/lib/site'

type Slug = (typeof services)[number]['slug']

// Each service's icon and the path its work takes, drawn as a small pipeline. The first stop is highlighted.
const LOOK: Record<Slug, { icon: LucideIcon; stops: string[] }> = {
  'ai-agents': { icon: Bot, stops: ['Request', 'Agent', 'CRM', 'Calendar', 'Reply'] },
  'process-automation': { icon: Workflow, stops: ['Task', 'Workflow', 'Done'] },
  'lead-management': { icon: Inbox, stops: ['Lead', 'Qualify', 'Book'] },
  'custom-software': { icon: LayoutDashboard, stops: ['Idea', 'Build', 'Launch'] },
  integration: { icon: Network, stops: ['CRM', 'Sync', 'Email'] },
}

const FEATURED: Slug = 'ai-agents'

/** A request travelling through a system: the pulse runs on its own, and the stops light up in turn on hover. */
function Pipeline({ stops }: { stops: string[] }) {
  return (
    <div aria-hidden="true" className="mt-8 rounded-2xl border border-[var(--rule)] bg-[var(--bg-primary)] p-4">
      <div className="relative flex items-center justify-between gap-2">
        <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-[image:var(--accent-gradient)] opacity-40" />
        <div className="pipeline-pulse absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_12px_rgba(45,91,255,0.8)]" />
        {stops.map((stop, i) => (
          <span
            key={stop}
            style={{ transitionDelay: `${i * 90}ms` }}
            className={`relative rounded-full border px-2 py-1 text-[0.6875rem] font-medium transition-[color,border-color,box-shadow] duration-500 motion-reduce:transition-none ${
              stops.length > 3 ? 'sm:px-3 sm:text-xs' : ''
            } ${stop === 'Calendar' ? 'hidden sm:inline' : ''} ${
              i === 1
                ? 'border-transparent bg-[image:var(--accent-gradient)] text-white group-hover:shadow-[0_6px_18px_-6px_rgba(45,91,255,0.8)]'
                : 'border-[var(--rule)] bg-white text-[var(--text-secondary)] group-hover:border-[var(--border-glow)] group-hover:text-[var(--accent-cyan)]'
            }`}
          >
            {stop}
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * The services page's showcase: a bento of 3D tilt cards. The wide feature card leads with one card beside it, three
 * more fill the next row and the invitation to talk runs full width beneath. Each card keeps the id that the footer,
 * homepage cards and structured data link to.
 */
export function ServicesShowcase() {
  const ordered = [...services].sort((a, b) => Number(b.slug === FEATURED) - Number(a.slug === FEATURED))
  return (
    <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-6">
      {ordered.map((service) => {
        const { icon: Icon, stops } = LOOK[service.slug]
        const feature = service.slug === FEATURED
        return (
          <li
            key={service.slug}
            id={service.slug}
            data-reveal
            className={`scroll-mt-28 ${feature ? 'sm:col-span-2 lg:col-span-4' : 'lg:col-span-2'}`}
          >
            <ServiceCard
              feature={feature}
              service={{
                ...service,
                // Links back to this very page are left out; every card ends with a way to start.
                links: [
                  ...service.links.filter((link) => !link.href.startsWith('/services')),
                  { href: '#final-cta', label: 'Discuss this service' },
                ],
              }}
              icon={
                <span
                  className={`flex shrink-0 items-center justify-center rounded-2xl bg-[image:var(--accent-gradient)] text-white shadow-[0_10px_24px_-10px_rgba(45,91,255,0.7)] ${
                    feature ? 'h-14 w-14' : 'h-11 w-11'
                  }`}
                >
                  <Icon aria-hidden="true" className={feature ? 'h-6 w-6' : 'h-5 w-5'} strokeWidth={1.75} />
                </span>
              }
              visual={<Pipeline stops={stops} />}
            />
          </li>
        )
      })}
      <li data-reveal className="sm:col-span-2 lg:col-span-6">
        <TiltCard maxTilt={2} className="p-7 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)]">Not sure where to start?</h3>
              <p className="mt-2 max-w-[36rem] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Tell us what slows your team down. In a free 20-minute audit we find what is worth automating first.
              </p>
            </div>
            <BookingButton className="shrink-0" />
          </div>
        </TiltCard>
      </li>
    </ul>
  )
}
