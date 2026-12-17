// components/sections/Events.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Events } from './Events'

describe('Events', () => {
  it('invites events and collaborations with working contact paths and no claimed partners', () => {
    const { container } = render(<Events />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Hosting an event or building something together?')
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#final-cta')
    expect(screen.getByRole('link', { name: 'Email us' }).getAttribute('href')).toMatch(/^mailto:axonvia@gmail\.com\?subject=/)
    expect(container).not.toHaveTextContent(/partnered with|sponsored by|as seen/i)
  })
})
