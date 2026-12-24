import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageShell, Breadcrumbs } from '@/components/landing/PageShell'
import { breadcrumb } from '@/components/landing/landing-json-ld'
import { portfolioTrail, Screenshot } from '@/components/portfolio/CaseStudyPage'
import { Section } from '@/components/ui/SectionHeader'
import { caseStudies, portfolioPage } from '@/lib/case-studies'
import { pageMetadata } from '@/lib/page-metadata'
import { SITE_URL } from '@/lib/site'

export const metadata = pageMetadata(portfolioPage)

export default function PortfolioPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: SITE_URL + portfolioPage.path,
    name: portfolioPage.title,
    description: portfolioPage.description,
    breadcrumb: breadcrumb(portfolioTrail),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: caseStudies.map((study, index) => ({
        '@type': 'ListItem', position: index + 1, name: study.name, url: SITE_URL + study.path,
      })),
    },
  }
  return (
    <PageShell jsonLd={jsonLd}>
      <Section labelledBy="portfolio-title" className="pt-28! md:pt-36!">
        <Breadcrumbs trail={portfolioTrail} />
        <h1 id="portfolio-title" className="mt-9 text-[clamp(2.6rem,6vw,5rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
          Automation portfolio
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--text-secondary)]">
          Follow a buyer from property search to viewing request, or shop for a gift with a budget in mind. Both are working demonstration projects built by Axonvia.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {caseStudies.map(study => (
            <article key={study.path} data-reveal className="overflow-hidden rounded-3xl border border-[var(--rule)] bg-[var(--glass)] shadow-[var(--shadow-card)]">
              <Link href={study.path} className="group block h-full focus-visible:outline-offset-[-4px]">
                <Screenshot slide={study.slides[0]} />
                <div className="p-6 md:p-8">
                  <p className="text-sm font-medium text-[var(--text-secondary)]">{study.industry} · Demonstration project</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight">{study.name}</h2>
                  <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{study.description}</p>
                  <span className="mt-7 inline-flex items-center gap-2 font-medium">
                    Read case study <ArrowUpRight aria-hidden className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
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
