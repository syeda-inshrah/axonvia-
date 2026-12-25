'use client'

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { TiltCard } from '@/components/ui/TiltCard'
import { gsap, ScrollTrigger, useGSAP, withMotion } from '@/lib/gsap'
import type { PortfolioProject } from '@/lib/portfolio'

type Card = {
  project: PortfolioProject
  slide: PortfolioProject['slides'][number]
  position: number
}

// How far apart neighbouring cards sit, as a share of the card's width: just under 100%, so the side cards tuck
// slightly behind the active one.
const STEP = 0.9
// With this many cards the carousel loops, so the active card always has a neighbour on both sides.
const LOOP_FROM = 5
// A drag of this share of a card's width (or a quick flick) moves to the next card.
const DRAG_THRESHOLD = 0.16

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

/** Decorative browser toolbar; shows the live address when the project has one. */
function BrowserBar({ link }: { link?: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-7 shrink-0 items-center border-b border-[var(--rule)] bg-[var(--bg-primary)] px-4 md:h-8"
    >
      <div className="flex gap-1.5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-[var(--rule-strong)]" />
        ))}
      </div>
      {link && (
        <span className="absolute left-1/2 -translate-x-1/2 rounded-full border border-[var(--rule)] bg-[var(--bg-card)] px-4 py-0.5 text-[0.625rem] text-[var(--text-muted)] md:px-6">
          {new URL(link).host}
        </span>
      )}
    </div>
  )
}

/** Splits text into words that can each rise out of their own mask. */
function MaskedWords({ text, name }: { text: string; name: 'title' | 'name' }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={`${word}-${i}`}>
      {i > 0 && ' '}
      <span className="inline-block overflow-hidden pb-[0.12em] align-top">
        <span data-word-of={name} className="inline-block">
          {word}
        </span>
      </span>
    </Fragment>
  ))
}

/** Round arrow button: on hover the arrow leaves through its own edge while a second one follows it in. */
function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: 'previous' | 'next'
  disabled: boolean
  onClick: () => void
}) {
  const Icon = direction === 'next' ? ArrowRight : ArrowLeft
  const move =
    'absolute inset-0 h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none'
  const [leaves, enters] =
    direction === 'next'
      ? ['group-hover/arrow:translate-x-[150%]', '-translate-x-[150%] group-hover/arrow:translate-x-0']
      : ['group-hover/arrow:-translate-x-[150%]', 'translate-x-[150%] group-hover/arrow:translate-x-0']
  return (
    <button
      type="button"
      aria-label={direction === 'next' ? 'Next project view' : 'Previous project view'}
      disabled={disabled}
      onClick={onClick}
      className="group/arrow flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-[transform,border-color,opacity] duration-300 hover:border-[var(--border-glow)] active:scale-95 disabled:pointer-events-none disabled:opacity-35 motion-reduce:transition-none"
    >
      <span aria-hidden="true" className="relative h-5 w-5 overflow-hidden">
        <Icon className={`${move} ${leaves}`} />
        <Icon className={`${move} ${enters}`} />
      </span>
    </button>
  )
}

/**
 * "Our Finest Work": a centred carousel of compact project cards, each a full 16:10 screenshot in a browser frame.
 * Cards are positioned purely with transforms (GPU-composited, no layout): the side cards sit a little further back
 * with a slight 3D turn, and anything beyond them is faded out. Mouse drag, touch swipe, arrow buttons, arrow keys
 * and clicking a side card all move it; vertical swipes are left to the page. The project details below update with
 * the active card. Reduced motion: no transitions, reveals or 3D turn.
 */
export function PortfolioCarousel({ projects }: { projects: PortfolioProject[] }) {
  const cards: Card[] = projects.flatMap((project) =>
    project.slides.map((slide, i) => ({
      project,
      slide,
      position: i + 1,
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

  // Entrance: the active card rises first, then its neighbours, then the controls and details. It animates a layer
  // inside each card, never the layer React positions, so the two can't fight over one transform.
  useGSAP(
    () =>
      withMotion(() => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-card-reveal]', root.current)
        gsap
          .timeline({
            defaults: { ease: 'expo.out', duration: 1.2 },
            scrollTrigger: { trigger: stage.current, start: 'top 82%', once: true },
          })
          .fromTo(
            layers,
            { opacity: 0, y: 56, rotateX: 10, scale: 0.95, transformPerspective: 1200 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              // Outwards from the first card; in a loop the last card is its left-hand neighbour.
              stagger: (i) => Math.min(i, layers.length - i) * 0.14,
              clearProps: 'transform',
            },
            0,
          )
          .fromTo('[data-reveal-copy]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.35)
          .fromTo('[data-word-of="name"]', { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.07 }, 0.5)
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

  // When the active card changes its title rises word by word and the caption fades in; the project's name does the
  // same only when the project itself changes (all skipped under reduced motion).
  const activeSlug = cards[active].project.slug
  const shownSlug = useRef(activeSlug)
  useEffect(() => {
    const el = caption.current
    const projectChanged = shownSlug.current !== activeSlug
    shownSlug.current = activeSlug
    if (reduced || !el) return
    const words = el.querySelectorAll(projectChanged ? '[data-word-of]' : '[data-word-of="title"]')
    const timeline = gsap
      .timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 0.8, stagger: 0.06 }, 0)
      .fromTo(
        el.querySelectorAll('[data-slide-caption]'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.12,
      )
    return () => {
      timeline.progress(1).kill()
    }
  }, [active, activeSlug, reduced])

  const last = cards.length - 1
  const count = cards.length
  const loops = count >= LOOP_FROM
  const go = (index: number) =>
    setActive(loops ? ((index % count) + count) % count : Math.max(0, Math.min(last, index)))
  // In a loop, a card's distance from the active one is measured the short way round. The jump from one end to the
  // other happens more than two cards out, where cards are fully faded.
  const wrap = (offset: number) => (loops ? ((((offset + count / 2) % count) + count) % count) - count / 2 : offset)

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
    const atEdge = !loops && ((active === 0 && dx > 0) || (active === last && dx < 0))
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
      <div>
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
          className={`relative mx-auto w-[76vw] select-none rounded-3xl pt-7 [perspective:1600px] [touch-action:pan-y] sm:w-[56vw] md:pt-8 lg:w-[min(36vw,480px)] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {/* The stage is as tall as the browser bar (its top padding) plus a 16:10 screenshot, so nothing is cropped. */}
          <div aria-hidden="true" className="aspect-[16/10]" />
          {cards.map((card, i) => {
            const offset = wrap(i - active + drag / STEP)
            const distance = Math.abs(offset)
            const isActive = i === active
            const scale = 1 - Math.min(distance, 2) * 0.1
            const turn = reduced ? 0 : Math.max(-14, Math.min(14, -offset * 12))
            const opacity = distance <= 1 ? 1 - distance * 0.15 : Math.max(0, 0.85 * (2 - distance))
            return (
              <div
                key={`${card.project.slug}:${card.slide.image}`}
                aria-roledescription="slide"
                aria-label={`${card.position} of ${card.project.slides.length}: ${card.project.name}, ${card.slide.title}`}
                aria-hidden={!isActive}
                onClick={() => !isActive && go(i)}
                className="group absolute inset-0 will-change-transform"
                style={{
                  transform: `translateX(${offset * STEP * 100}%) scale(${scale}) rotateY(${turn}deg)`,
                  opacity,
                  zIndex: 20 - Math.round(distance * 2),
                  transition,
                  pointerEvents: opacity < 0.1 ? 'none' : 'auto',
                }}
              >
                {/* Only the active card answers the pointer; the others are click targets. */}
                <div data-card-reveal className={`h-full ${isActive ? '' : 'pointer-events-none'}`}>
                  <TiltCard maxTilt={4} className="shadow-[0_32px_64px_-34px_rgba(30,40,120,0.45)]!">
                    <BrowserBar link={card.project.link} />
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                      <Image
                        src={card.slide.image}
                        alt={card.slide.alt}
                        fill
                        sizes="(min-width: 1024px) min(36vw, 480px), (min-width: 640px) 56vw, 76vw"
                        draggable={false}
                        className="object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </div>
                    {!isActive && <div aria-hidden="true" className="absolute inset-0 bg-[var(--bg-primary)]/25" />}
                  </TiltCard>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-[40rem] flex-col items-center px-5 text-center md:mt-10">
        <div data-reveal-copy className="flex items-center gap-4">
          <ArrowButton direction="previous" disabled={!loops && active === 0} onClick={() => go(active - 1)} />
          <span className="min-w-14 text-sm tabular-nums text-[var(--text-muted)]" aria-hidden="true">
            {String(current.position).padStart(2, '0')} / {String(current.project.slides.length).padStart(2, '0')}
          </span>
          <ArrowButton direction="next" disabled={!loops && active === last} onClick={() => go(active + 1)} />
        </div>

        <div ref={caption} data-reveal-copy aria-live="polite" className="mt-7">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[1.75rem]">
              <MaskedWords text={current.project.name} name="name" />
            </h3>
            {current.project.label && (
              <span className="rounded-full border border-[var(--rule-strong)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {current.project.label}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-medium text-[var(--accent-cyan)]">{current.project.category}</p>
          {current.project.description && (
            <p className="mt-4 text-[var(--text-secondary)]">{current.project.description}</p>
          )}
          <p data-slide-title className="mt-5 text-sm font-semibold text-[var(--text-primary)]">
            <MaskedWords text={current.slide.title} name="title" />
          </p>
          <p data-slide-caption className="text-sm text-[var(--text-secondary)]">
            {current.slide.caption}
          </p>
          {current.project.disclosure && (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              {current.project.disclosure}
              {current.project.caseStudy && (
                <> <Link className="link-underline" href={current.project.caseStudy}>View case study →</Link></>
              )}
            </p>
          )}
        </div>

        {current.project.link && (
          <a
            data-reveal-copy
            href={current.project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[image:var(--accent-gradient)] px-5 text-sm font-semibold text-[var(--on-accent)] shadow-[0_14px_30px_-14px_rgba(45,91,255,0.8)]"
          >
            {current.project.linkLabel ?? 'View Project'}
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        )}
      </div>
    </div>
  )
}
