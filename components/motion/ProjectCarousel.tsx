'use client'

import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * A horizontal carousel built on native scrolling with scroll snap: touch and trackpad swipes work as usual,
 * the page's vertical scroll is never taken over, and there is no layout measuring on load. Previous/next
 * buttons move one card at a time (instantly under reduced motion); with the track focused, the arrow keys and
 * Home/End do the same. The buttons disable themselves at either end.
 */
export function ProjectCarousel({ children, label, testId }: { children: ReactNode; label: string; testId?: string }) {
  const track = useRef<HTMLUListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  function go(direction: -1 | 1 | 'start' | 'end') {
    const el = track.current
    if (!el) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
    if (direction === 'start') return el.scrollTo({ left: 0, behavior })
    if (direction === 'end') return el.scrollTo({ left: el.scrollWidth, behavior })
    const card = el.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? el.clientWidth) + gap), behavior })
  }

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const keys: Record<string, -1 | 1 | 'start' | 'end'> = { ArrowLeft: -1, ArrowRight: 1, Home: 'start', End: 'end' }
    const direction = keys[event.key]
    if (direction === undefined || event.target !== event.currentTarget) return
    event.preventDefault()
    go(direction)
  }

  const buttonClasses =
    'flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-[opacity,border-color,transform] duration-300 hover:border-[var(--border-glow)] active:scale-95 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none'

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        data-testid={testId}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-cyan)] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child, i) => (
          <li
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${Children.count(children)}`}
            className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-2.5rem)/3)]"
          >
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-end gap-3">
        <button type="button" aria-label="Previous project" disabled={atStart} onClick={() => go(-1)} className={buttonClasses}>
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <button type="button" aria-label="Next project" disabled={atEnd} onClick={() => go(1)} className={buttonClasses}>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
