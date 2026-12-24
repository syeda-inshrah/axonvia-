import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs, PageShell } from '@/components/landing/PageShell'
import { breadcrumb, ORG_ID } from '@/components/landing/landing-json-ld'
import { BookingButton } from '@/components/ui/BookingButton'
import { buttonClasses } from '@/components/ui/buttonStyles'
import { Section, SectionHeader } from '@/components/ui/SectionHeader'
import { portfolioPage, type CaseStudy } from '@/lib/case-studies'
import type { PortfolioSlide } from '@/lib/portfolio'
import { SITE_URL, siteConfig } from '@/lib/site'

export const portfolioTrail = [
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: portfolioPage.path },
]

export function Screenshot({ slide }: { slide: PortfolioSlide }) {
  return (
    <Image src={slide.image} alt={slide.alt} width={1440} height={900}
      sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
      className="h-auto w-full" />
  )
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const trail = [...portfolioTrail, { name: study.name, path: study.path }]
  const url = SITE_URL + study.path
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url,
    name: study.title,
    description: study.description,
    breadcrumb: breadcrumb(trail),
    isPartOf: { '@type': 'CollectionPage', url: SITE_URL + portfolioPage.path },
    mainEntity: {
      '@type': 'CreativeWork',
      '@id': url + '#demo',
      name: study.name,
      genre: 'Demonstration project',
      description: study.description,
      url: study.demo,
      creator: { '@type': 'Organization', '@id': ORG_ID, name: siteConfig.name },
      image: study.slides.map(slide => SITE_URL + slide.image),
    },
  }
  const [cover, ...screens] = study.slides
  return (
    <PageShell jsonLd={jsonLd}>
      <Section labelledBy="project-title" className="pt-28! md:pt-36!">
        <Breadcrumbs trail={trail} />
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-[var(--text-secondary)]">{study.industry} · Demonstration project</p>
            <h1 id="project-title" className="mt-4 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.045em]">{study.name}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">{study.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={study.demo} target="_blank" rel="noopener noreferrer" className={buttonClasses('primary', 'default', 'gap-2')}>
                View Live Demo <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <BookingButton variant="secondary" />
            </div>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">{study.disclosure}</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-[var(--rule)] shadow-[var(--shadow-card)]">
            <Screenshot slide={cover} />
          </div>
        </div>
      </Section>
      <Section wash labelledBy="workflow">
        <SectionHeader id="workflow" title={study.workflowTitle} subtitle={study.problem} />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {study.steps.map((step, i) => (
            <li key={step.title} data-reveal className="rounded-2xl border border-[var(--rule)] bg-[var(--glass)] p-7">
              <span aria-hidden className="font-mono text-sm text-[var(--text-secondary)]">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[var(--text-secondary)]"><strong>Built with</strong> {study.technology.join(' · ')}</p>
      </Section>
      <Section labelledBy="screens">
        <SectionHeader id="screens" title="Inside the demo" />
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {screens.map(slide => (
            <figure key={slide.image} data-reveal>
              <a href={slide.image} className="block overflow-hidden rounded-2xl border border-[var(--rule)] shadow-[var(--shadow-card)]">
                <Screenshot slide={slide} />
              </a>
              <figcaption className="mt-5">
                <h3 className="text-xl font-semibold tracking-tight">{slide.title}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">{slide.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <nav aria-label="Related services" className="mt-14 flex flex-wrap gap-6 border-t border-[var(--rule)] pt-8 font-medium">
          <Link href={study.industryPath} className="link-underline">{study.industry} AI automation</Link>
          <Link href="/ai-chatbots" className="link-underline">Custom AI chatbots</Link>
          <Link href="/services#process-automation" className="link-underline">Workflow automation</Link>
        </nav>
      </Section>
    </PageShell>
  )
}
