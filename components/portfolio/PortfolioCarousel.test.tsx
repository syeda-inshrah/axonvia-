import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { PortfolioCarousel } from './PortfolioCarousel'
import { OurFinestWork } from './OurFinestWork'
import { portfolio, type PortfolioProject } from '@/lib/portfolio'

const demo: PortfolioProject = {
  slug: 'demo',
  name: 'Demo Project',
  category: 'Testing',
  label: 'Axonvia portfolio demo',
  slides: [
    { image: '/a.webp', alt: 'First view', title: 'First', caption: 'First caption' },
    { image: '/b.webp', alt: 'Second view', title: 'Second', caption: 'Second caption' },
  ],
}

describe('PortfolioCarousel', () => {
  it('shows the active project details and moves with the arrow buttons', () => {
    render(<PortfolioCarousel projects={[demo]} />)
    expect(screen.getByRole('heading', { name: 'Demo Project' })).toBeInTheDocument()
    expect(screen.getByText('Axonvia portfolio demo')).toBeInTheDocument()
    expect(screen.getByText('First caption')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous project view' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Next project view' }))
    expect(screen.getByText('Second caption')).toBeInTheDocument()
    expect(screen.queryByText('First caption')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next project view' })).toBeDisabled()
  })

  it('moves with the arrow keys and hides inactive slides from assistive technology', () => {
    render(<PortfolioCarousel projects={[demo]} />)
    const region = screen.getByRole('region', { name: 'Our finest work' })
    fireEvent.keyDown(region, { key: 'ArrowRight' })
    expect(screen.getByText('Second caption')).toBeInTheDocument()
    expect(screen.getByLabelText('1 of 2: Demo Project, First')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByLabelText('2 of 2: Demo Project, Second')).toHaveAttribute('aria-hidden', 'false')
    fireEvent.keyDown(region, { key: 'Home' })
    expect(screen.getByText('First caption')).toBeInTheDocument()
  })

  it('loops once there are enough cards, so the active one always has a neighbour on both sides', () => {
    const slides = ['A', 'B', 'C', 'D', 'E'].map((title) => ({ image: '/a.webp', alt: title, title, caption: `${title} caption` }))
    render(<PortfolioCarousel projects={[{ ...demo, slides }]} />)
    fireEvent.click(screen.getByRole('button', { name: 'Previous project view' }))
    expect(screen.getByText('E caption')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next project view' }))
    expect(screen.getByText('A caption')).toBeInTheDocument()
  })

  it('shows "View Project" only when the project has a link', () => {
    const { unmount } = render(<PortfolioCarousel projects={[demo]} />)
    expect(screen.queryByRole('link', { name: /View Project/ })).not.toBeInTheDocument()
    unmount()
    render(<PortfolioCarousel projects={[{ ...demo, link: 'https://example.com' }]} />)
    const link = screen.getByRole('link', { name: /View Project/ })
    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})

describe('OurFinestWork', () => {
  it('features Aurel Estates, labelled as a demo, with real screenshots', () => {
    render(<OurFinestWork />)
    expect(screen.getByRole('heading', { level: 2, name: 'Our Finest Work' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Aurel Estates' })).toBeInTheDocument()
    expect(screen.getByText('Axonvia portfolio demo')).toBeInTheDocument()
    expect(screen.getByText('Real Estate · Web Development · Automation')).toBeInTheDocument()
    expect(screen.getByText(/featuring intelligent property matching, advanced filters/)).toBeInTheDocument()
    const link = screen.getByRole('link', { name: 'View Live Demo' })
    expect(link).toHaveAttribute('href', 'https://aurelestate.vercel.app/')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('wraps to the Velora demo and links to its case study', () => {
    render(<OurFinestWork />)
    fireEvent.click(screen.getByRole('button', { name: 'Previous project view' }))
    expect(screen.getByRole('heading', { name: 'Velora Commerce' })).toBeInTheDocument()
    expect(screen.getByText('Demonstration project')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View Live Demo' })).toHaveAttribute('href', 'https://veloracommerce.vercel.app/')
    expect(screen.getByRole('link', { name: /View case study/ })).toHaveAttribute('href', '/portfolio/velora-commerce')
  })

  it('points every slide at an image that exists', () => {
    expect(portfolio[0].slides[0].image).toBe('/images/projects/aurel-estates.webp')
    for (const slide of portfolio.flatMap((project) => project.slides))
      expect(existsSync(`public${slide.image}`), slide.image).toBe(true)
  })

  it('renders nothing without projects', () => {
    const { container } = render(<OurFinestWork projects={[]} />)
    expect(container).toBeEmptyDOMElement()
  })
})
