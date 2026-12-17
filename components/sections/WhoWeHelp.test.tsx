// components/sections/WhoWeHelp.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WhoWeHelp } from './WhoWeHelp'

describe('WhoWeHelp', () => {
  it('links each of the six industry cards to its own landing page', () => {
    render(<WhoWeHelp />)
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
    expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Clinics & Med Spas', '/clinics-med-spas-ai-automation'],
      ['Real Estate', '/real-estate-ai-automation'],
      ['Coaches & Consultants', '/coaches-consultants-ai-automation'],
      ['Agencies', '/agency-ai-automation'],
      ['E-commerce', '/ecommerce-ai-automation'],
      ['Home Services', '/home-services-ai-automation'],
    ])
  })
})
