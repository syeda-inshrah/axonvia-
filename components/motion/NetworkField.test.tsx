import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AmbientBackground } from './AmbientBackground'

describe('AmbientBackground', () => {
  it('is decoration only: hidden from assistive technology, never in the way of the pointer', () => {
    const { container } = render(<AmbientBackground />)
    const root = container.firstElementChild
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root).toHaveClass('pointer-events-none', 'fixed', '-z-10')
    // Switches on the page-wide grid in globals.css.
    expect(root).toHaveAttribute('data-site-background')
    expect(container.querySelectorAll('canvas')).toHaveLength(1)
  })

  it('does nothing where canvas is unavailable', () => {
    const raf = vi.spyOn(window, 'requestAnimationFrame')
    const { container, unmount } = render(<AmbientBackground />)
    expect(container.querySelector('canvas')).toHaveAttribute('data-network-field', '')
    unmount()
    expect(raf).not.toHaveBeenCalled()
    raf.mockRestore()
  })
})
