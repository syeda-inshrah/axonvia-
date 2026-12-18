'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, refreshOnPageResize, useGSAP, withMotion } from '@/lib/gsap'

/**
 * The footer's closing reveal: as the page's last screen scrolls in, the footer columns (marked
 * `data-footer-col`) rise and settle one after another, finishing exactly when the page reaches its end
 * (`bottom bottom` is always reachable, however tall the footer is). Scrubbed, so it reverses on the way back up.
 * Transforms and opacity only, so nothing reflows. Desktop only; under reduced motion the footer is simply there.
 */
export function FooterReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () =>
      withMotion(() => {
        refreshOnPageResize()
        gsap.fromTo(
          '[data-footer-col]',
          { y: 48, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
          }
        )
        // Desktop only: there the footer fits on one screen. Stacked on phones and tablets it is several screens
        // tall, and a single reveal spread across it would leave links half-faded for too long.
      }, '(min-width: 1024px)'),
    { scope: root }
  )

  return <div ref={root}>{children}</div>
}
