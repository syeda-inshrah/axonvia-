import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AmbientBackground } from './AmbientBackground'

describe('AmbientBackground', () => {
  it('marks public pages without rendering any background layers', () => {
    const { container } = render(<AmbientBackground />)
    const root = container.querySelector('[data-site-background]')
    expect(root).toHaveAttribute('hidden')
    expect(root).toBeEmptyDOMElement()
  })
})
