import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs, PageShell } from '@/components/landing/PageShell'
import { breadcrumb } from '@/components/landing/landing-json-ld'
import { Screenshot } from '@/components/portfolio/CaseStudyPage'
import { Section } from '@/components/ui/SectionHeader'
import { pageMetadata } from '@/lib/page-metadata'
import { resources, resourcesPage, resourceTrail } from '@/lib/resources'
import { SITE_URL } from '@/lib/site'

export const metadata = pageMetadata(resourcesPage)

export default function ResourcesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: SITE_URL + resourcesPage.path,
    name: resourcesPage.title,
    description: resourcesPage.description,
    breadcrumb: breadcrumb(resourceTrail),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: resources.map((guide, index) => ({
        '@type': 'ListItem', position: index + 1, name: guide.headline, url: SITE_URL + guide.path,
      })),
    },
  }

  return (
    <PageShell jsonLd={jsonLd}>
      <Section labelledBy="resources-title" className="pt-28! md:pt-36!">
        <Breadcrumbs trail={resourceTrail} />
        <h1 id="resources-title" className="mt-9 text-[clamp(2.6rem,6vw,5rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
          Business automation <span className="text-gradient">guides</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
          Start with a task your team handles every day. Each guide walks through a workflow, shows a working demo and gives you a checklist to try before launch.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {resources.map(guide => (
            <article key={guide.slug} data-reveal>
              <Link href={guide.path} aria-labelledby={guide.slug}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--rule)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-raised)]">
                <div className="border-b border-[var(--rule)]">
                  <Screenshot slide={guide.images[0]} />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-sm font-medium text-[var(--accent-purple)]">{guide.category}</p>
                  <h2 id={guide.slug} className="mt-3 text-2xl leading-tight font-semibold tracking-[-0.03em] md:text-3xl">{guide.headline}</h2>
                  <p className="mt-4 mb-7 leading-relaxed text-[var(--text-secondary)]">{guide.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 font-medium text-[var(--accent-cyan)]">
                    Read guide <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  )
}
