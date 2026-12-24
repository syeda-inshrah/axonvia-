import Link from 'next/link'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { portfolio, type PortfolioProject } from '@/lib/portfolio'
import { PortfolioCarousel } from './PortfolioCarousel'

/**
 * Homepage portfolio section. Renders nothing when there are no projects, so an empty list never shows an empty
 * frame. Side cards run past the content column, so the section clips sideways.
 */
export function OurFinestWork({ projects = portfolio }: { projects?: PortfolioProject[] }) {
  if (projects.every((project) => project.slides.length === 0)) return null
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 overflow-x-clip py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 min-[1280px]:px-0">
        <SectionHeader
          id="work-title"
          title="Our Finest Work"
          subtitle="A closer look at what we build: websites, assistants and automation working together as one system."
        />
      </div>
      <div className="mt-14 md:mt-16">
        <PortfolioCarousel projects={projects} />
      </div>
      <p className="mt-8 text-center font-medium">
        <Link href="/portfolio" className="link-underline">Explore all demo case studies →</Link>
      </p>
    </section>
  )
}
