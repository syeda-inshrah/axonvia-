import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { Breadcrumbs, PageShell } from '@/components/landing/PageShell'
import { breadcrumb, ORG_ID } from '@/components/landing/landing-json-ld'
import { BookingButton } from '@/components/ui/BookingButton'
import { pageMetadata } from '@/lib/page-metadata'
import { resources, resourceTrail } from '@/lib/resources'
import { SITE_URL, siteConfig } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return resources.map(({ slug }) => ({ slug }))
}

function getGuide(slug: string) {
  return resources.find(guide => guide.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const guide = getGuide((await params).slug)
  const metadata = pageMetadata(guide)
  const { image, alt } = guide.images[0]
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article' as const, images: [{ url: image, alt }] },
    twitter: { ...metadata.twitter, images: [{ url: image, alt }] },
  }
}

const heading = 'text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.035em]'

export default async function ResourcePage({ params }: Props) {
  const guide = getGuide((await params).slug)
  const trail = [...resourceTrail, { name: guide.title, path: guide.path }]
  const url = SITE_URL + guide.path
  const organization = { '@type': 'Organization', '@id': ORG_ID, name: siteConfig.name, url: SITE_URL }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': url + '#article',
        url,
        mainEntityOfPage: url,
        headline: guide.headline,
        description: guide.description,
        articleSection: guide.category,
        author: organization,
        publisher: organization,
        image: guide.images.map(slide => SITE_URL + slide.image),
      },
      breadcrumb(trail),
    ],
  }

  return (
    <PageShell jsonLd={jsonLd}>
      <article className="mx-auto max-w-[1200px] px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28 min-[1280px]:px-0">
        <Breadcrumbs trail={trail} />
        <header className="mt-12 border-b border-[var(--rule)] pb-10 md:pb-14">
          <p className="text-sm font-medium text-[var(--accent-purple)]">{guide.category} · By {siteConfig.name}</p>
          <h1 className="mt-4 max-w-[24ch] text-[clamp(2.35rem,5vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.045em]">{guide.headline}</h1>
          <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">{guide.intro}</p>
        </header>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[16rem_minmax(0,46rem)] lg:gap-20">
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="font-semibold">In this guide</p>
            <ol className="mt-4 space-y-3 border-l border-[var(--rule)] pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {guide.sections.map(section => (
                <li key={section.id}><a className="link-underline" href={'#' + section.id}>{section.heading}</a></li>
              ))}
              <li><a className="link-underline" href="#checklist">Before you launch</a></li>
            </ol>
          </nav>
          <div className="min-w-0 space-y-14">
            {guide.sections.map(({ id, heading: title, paragraphs, example, figure }) => (
              <section key={id} id={id} className="scroll-mt-28">
                <h2 className={heading}>{title}</h2>
                {paragraphs.map(text => (
                  <p key={text} className="mt-5 text-lg leading-[1.75] text-[var(--text-secondary)]">{text}</p>
                ))}
                {example && (
                  <div className="mt-7 rounded-2xl bg-[var(--tint-violet)] p-6">
                    <p className="text-sm font-medium text-[var(--accent-purple)]">Sample wording</p>
                    <p className="mt-2 text-lg leading-relaxed">{example}</p>
                  </div>
                )}
                {figure && (
                  <figure className="mt-8">
                    <Image src={figure.image} alt={figure.alt} width={1440} height={900}
                      sizes="(min-width: 1024px) 736px, 100vw"
                      className="h-auto w-full rounded-2xl border border-[var(--rule)] shadow-[var(--shadow-card)]" />
                    <figcaption className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <strong>{guide.study.name} demo.</strong> {figure.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            <section id="checklist" className="scroll-mt-28 rounded-3xl border border-[var(--rule)] p-6 md:p-8">
              <h2 className={heading}>Before you launch</h2>
              <ul className="mt-6 space-y-4">
                {guide.checks.map(check => (
                  <li key={check} className="flex gap-3 text-[var(--text-secondary)]">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-[var(--accent-cyan)]" />{check}
                  </li>
                ))}
              </ul>
              <div className="mt-8"><BookingButton /></div>
            </section>
            <section>
              <h2 className={heading}>Explore the demo and services</h2>
              <ul className="mt-5 space-y-3 font-medium text-[var(--accent-cyan)]">
                <li><Link className="link-underline" href={guide.study.path}>{guide.study.name} demo case study</Link></li>
                {guide.services.map(service => (
                  <li key={service.path}><Link className="link-underline" href={service.path}>{service.label}</Link></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </PageShell>
  )
}
