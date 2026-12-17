// components/motion/GlassFill.test.tsx
import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GlassFill } from './GlassFill'

function glass() {
  const { container } = render(<GlassFill />)
  return container.querySelector<SVGSVGElement>('svg[data-glass]')!
}

afterEach(() => vi.restoreAllMocks())

describe('GlassFill', () => {
  it('is decorative: hidden from assistive tech and never focusable', () => {
    const svg = glass()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
  })

  it('keeps the liquid inside the glass and moves it with one --fill level', () => {
    const svg = glass()
    expect(svg.querySelector('clipPath#glass-inside path')).not.toBeNull()
    expect(svg.querySelector('[clip-path="url(#glass-inside)"] .glass-level')).not.toBeNull()
  })

  it('uses only the site palette for the liquid', () => {
    const stops = Array.from(glass().querySelectorAll('#glass-liquid stop'), (stop) => stop.getAttribute('stop-color'))
    expect(stops).toEqual(['#5B8CFF', '#2D5BFF', '#6A3FF0'])
  })

  it('holds a still, well-filled level for reduced motion, even when the page scrolls', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList
    )
    const svg = glass()
    expect(svg.style.getPropertyValue('--fill')).toBe('0.62')
    window.dispatchEvent(new Event('scroll'))
    expect(svg.style.getPropertyValue('--fill')).toBe('0.62')
  })

  it('follows the scroll when motion is welcome', () => {
    const svg = glass()
    expect(Number(svg.style.getPropertyValue('--fill'))).toBeGreaterThanOrEqual(0.08)
  })
})
