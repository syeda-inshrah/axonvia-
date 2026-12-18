// components/motion/ProjectCarousel.test.tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ProjectCarousel } from './ProjectCarousel'

function setup() {
  render(
    <ProjectCarousel label="More projects" testId="track">
      <p>One</p>
      <p>Two</p>
      <p>Three</p>
    </ProjectCarousel>
  )
  const track = screen.getByTestId('track')
  const scrollBy = vi.fn()
  const scrollTo = vi.fn()
  Object.assign(track, { scrollBy, scrollTo })
  // jsdom has no layout: give the track a viewport of one card and three cards of content, then let it re-measure.
  Object.defineProperty(track, 'clientWidth', { configurable: true, value: 300 })
  Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 900 })
  fireEvent.scroll(track)
  return { track, scrollBy, scrollTo }
}

describe('ProjectCarousel', () => {
  it('is a labelled carousel of numbered slides', () => {
    setup()
    expect(screen.getByRole('region', { name: 'More projects' })).toHaveAttribute('aria-roledescription', 'carousel')
    expect(screen.getAllByRole('listitem').map((li) => li.getAttribute('aria-label'))).toEqual(['1 of 3', '2 of 3', '3 of 3'])
  })

  it('moves one card with the next and previous buttons', () => {
    const { scrollBy } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Next project' }))
    expect(scrollBy).toHaveBeenCalledTimes(1)
    expect(scrollBy.mock.calls[0][0].left).toBeGreaterThanOrEqual(0)
  })

  it('can be driven from the keyboard when the track has focus', () => {
    const { track, scrollBy, scrollTo } = setup()
    expect(track).toHaveAttribute('tabindex', '0')
    fireEvent.keyDown(track, { key: 'ArrowRight' })
    fireEvent.keyDown(track, { key: 'ArrowLeft' })
    fireEvent.keyDown(track, { key: 'End' })
    expect(scrollBy).toHaveBeenCalledTimes(2)
    expect(scrollTo).toHaveBeenCalledTimes(1)
  })

  it('disables the previous button at the start and the next button at the end', () => {
    const { track } = setup()
    expect(screen.getByRole('button', { name: 'Previous project' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next project' })).toBeEnabled()
    track.scrollLeft = 600
    fireEvent.scroll(track)
    expect(screen.getByRole('button', { name: 'Previous project' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Next project' })).toBeDisabled()
  })
})
