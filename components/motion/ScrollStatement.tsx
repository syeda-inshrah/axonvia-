'use client'

import { Fragment, useRef } from 'react'
import { gsap, useGSAP, withMotion } from '@/lib/gsap'

/**
 * A large serif statement read in step with the scroll: each word turns from muted ink, through the brand blue,
 * to full navy as the passage moves up the screen (ScrollTrigger scrub). The text is ordinary text throughout;
 * without motion it simply shows at full strength.
 */
export function ScrollStatement({ text, className = '' }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () =>
      withMotion(() => {
        // Each word passes from muted ink through the brand blue to full navy as the reading line reaches it.
        // The muted start (#535E7A on the page) still measures about 6:1, so unread words stay readable.
        const words = gsap.utils.toArray<HTMLElement>('[data-statement-word]')
        // Set up front (not inside the scrubbed timeline) so words are muted before the reveal begins.
        gsap.set(words, { color: '#535E7A' })
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 },
        })
        words.forEach((word, i) => {
          tl.to(word, { color: '#2950F0', duration: 0.5 }, i * 0.08).to(word, { color: '#0A1433', duration: 0.5 }, i * 0.08 + 0.5)
        })
      }),
    { scope: root }
  )

  return (
    <p ref={root} data-statement className={className}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span data-statement-word>{word}</span>
        </Fragment>
      ))}
    </p>
  )
}
