'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP, withMotion } from '@/lib/gsap'
import type { PortfolioProject } from '@/lib/portfolio'

type Card = {
  project: PortfolioProject
  slide: PortfolioProject['slides'][number]
  key: string
}

// How far apart neighbouring cards sit, as a share of the card's width: below 100% they tuck behind the active
// card and peek out at the sides.
const STEP = 0.8
// A drag of this share of a card's width (or a quick flick) moves to the next card.
const DRAG_THRESHOLD = 0.16

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/**
 * "Our Finest Work": a centred carousel of large project screenshots. Cards are positioned purely with
 * transforms (GPU-composited, no layout), side cards scaled back with a slight 3D turn. Mouse drag, touch swipe,
 * arrow buttons, arrow keys and clicking a side card all move it; vertical swipes are left to the page. The
 * project details below the active card update with a short fade. Reduced motion: no transitions or 3D turn.
 */
export function PortfolioCarousel({ projects }: { projects: PortfolioProject[] }) {
  const cards: Card[] = projects.flatMap((project) =>
    project.slides.map((slide, i) => ({
      project,
      slide,
      key: `${project.slug}-${i}`,
    })),
  )
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(0)
  const [reduced, setReduced] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const caption = useRef<HTMLDivElement>(null)
  const pointer = useRef<{
    id: number
    x: number
    y: number
    t: number
    width: number
    axis?: 'x' | 'y'
    moved: boolean
  } | null>(null)
  const suppressClick = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  // Entrance: the stage rises and settles from slightly zoomed out as it scrolls into view. It animates the
  // wrapper, never the cards, so it can't fight the card transforms React controls.
  useGSAP(
    () =>
      withMotion(() => {
        const el = root.current?.querySelector('[data-stage-wrap]')
        if (!el) return
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 70,
            scale: 0.92,
            rotateX: 8,
            transformPerspective: 1400,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        )
        ScrollTrigger.refresh()
      }),
    { scope: root },
  )

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Fade the details in whenever the active card changes (skipped under reduced motion).
  useEffect(() => {
    if (reduced || !caption.current) return
    const tween = gsap.fromTo(
      caption.current.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.05 },
    )
    return () => {
      tween.kill()
    }
  }, [active, reduced])

  const last = cards.length - 1
  const go = (index: number) => setActive(Math.max(0, Math.min(last, index)))

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointer.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      t: performance.now(),
      width: stage.current?.offsetWidth ?? 1,
      moved: false,
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const p = pointer.current
    if (!p || p.id !== event.pointerId) return
    const dx = event.clientX - p.x
    const dy = event.clientY - p.y
    if (!p.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      // Mostly vertical: a page scroll, not a swipe. Leave it to the browser.
      p.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
      if (p.axis === 'x') event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (p.axis !== 'x') return
    p.moved = true
    // Resist past either end.
    const atEdge = (active === 0 && dx > 0) || (active === last && dx < 0)
    setDrag((atEdge ? dx / 3 : dx) / p.width)
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const p = pointer.current
    if (!p || p.id !== event.pointerId) return
    pointer.current = null
    if (!p.moved) return
    suppressClick.current = true
    const dx = event.clientX - p.x
    const velocity = dx / Math.max(1, performance.now() - p.t) // px per ms
    const cardsMoved = Math.round(Math.abs(dx) / (p.width * STEP))
    if (Math.abs(dx) > p.width * DRAG_THRESHOLD || Math.abs(velocity) > 0.5) {
      go(active - Math.sign(dx) * Math.max(1, cardsMoved))
    }
    setDrag(0)
  }

  function onPointerCancel() {
    pointer.current = null
    setDrag(0)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    go(moves[event.key])
  }

  const current = cards[active]
  const dragging = drag !== 0
  const transition = reduced || dragging ? 'none' : `transform 900ms ${EASE}, opacity 700ms ${EASE}`
  const arrowClasses =
    'flex h-12 w-12 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-[transform,border-color,opacity] duration-300 hover:-translate-y-0.5 hover:border-[var(--border-glow)] active:scale-95 disabled:pointer-events-none disabled:opacity-35 motion-reduce:transition-none'

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our finest work"
      ref={root}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="outline-none focus-visible:[&_[data-stage]]:outline-2 focus-visible:[&_[data-stage]]:outline-offset-8 focus-visible:[&_[data-stage]]:outline-[var(--accent-cyan)]"
    >
      <div data-stage-wrap>
        <div
          ref={stage}
          data-stage
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onClickCapture={(event) => {
            // A drag ends with a click on whatever card is under the pointer; don't treat it as a selection.
            if (suppressClick.current) {
              event.preventDefault()
              event.stopPropagation()
              suppressClick.current = false
            }
          }}
          className={`relative mx-auto aspect-[16/10] w-[86vw] select-none rounded-[1.75rem] [perspective:1800px] [touch-action:pan-y] sm:w-[78vw] lg:w-[min(64vw,880px)] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {cards.map((card, i) => {
            const offset = i - active + drag / STEP
            const distance = Math.abs(offset)
            const isActive = i === active
            const scale = 1 - Math.min(distance, 2) * 0.1
            const turn = reduced ? 0 : Math.max(-16, Math.min(16, -offset * 9))
            return (
              <div
                key={card.key}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${cards.length}: ${card.project.name}, ${card.slide.title}`}
                aria-hidden={!isActive}
                onClick={() => !isActive && go(i)}
                className="group absolute inset-0 will-change-transform"
                style={{
                  transform: `translateX(${offset * STEP * 100}%) scale(${scale}) rotateY(${turn}deg)`,
                  opacity: distance > 2.4 ? 0 : 1 - Math.min(distance, 2) * 0.28,
                  zIndex: 20 - Math.round(distance * 2),
                  transition,
                  pointerEvents: distance > 2.4 ? 'none' : 'auto',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/70 bg-[var(--bg-card)] shadow-[0_50px_100px_-45px_rgba(30,40,120,0.5)] ring-1 ring-[var(--rule)]">
                  <Image
                    src={card.slide.image}
                    alt={card.slide.alt}
                    fill
                    sizes="(min-width: 1024px) min(64vw, 880px), (min-width: 640px) 78vw, 86vw"
                    draggable={false}
                    className={`object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${isActive ? 'group-hover:scale-[1.035]' : ''}`}
                  />
                  {!isActive && <div aria-hidden="true" className="absolute inset-0 bg-[var(--bg-primary)]/25" />}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-[86vw] flex-col gap-8 px-1 sm:w-[78vw] lg:w-[min(64vw,880px)] md:mt-12 md:flex-row md:items-start md:justify-between">
        <div ref={caption} aria-live="polite" className="max-w-[36rem]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[1.75rem]">
              {current.project.name}
            </h3>
            {current.project.label && (
              <span className="rounded-full border border-[var(--rule-strong)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {current.project.label}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-medium text-[var(--accent-cyan)]">{current.project.category}</p>
          <p className="mt-4 text-[var(--text-primary)]">
            <span className="font-semibold">{current.slide.title}.</span>{' '}
            <span className="text-[var(--text-secondary)]">{current.slide.caption}</span>
          </p>
          {current.project.disclosure && (
            <p className="mt-3 text-xs text-[var(--text-muted)]">{current.project.disclosure}</p>
          )}
          {current.project.link && (
            <a
              href={current.project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[image:var(--accent-gradient)] px-5 text-sm font-semibold text-[var(--on-accent)] shadow-[0_14px_30px_-14px_rgba(45,91,255,0.8)]"
            >
              View Project
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-4 md:pt-1">
          <span className="text-sm tabular-nums text-[var(--text-muted)]" aria-hidden="true">
            {String(active + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            aria-label="Previous project view"
            disabled={active === 0}
            onClick={() => go(active - 1)}
            className={arrowClasses}
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next project view"
            disabled={active === last}
            onClick={() => go(active + 1)}
            className={arrowClasses}
          >
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
