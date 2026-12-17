'use client'

import { useEffect, useRef } from 'react'

// The level is a share of the glass's inner height: nearly empty as the glass scrolls into view, nearly full as it
// leaves the top of the screen.
const MIN_FILL = 0.08
const MAX_FILL = 0.94
// Reduced motion, and pages without JavaScript, show this still level (see globals.css).
const STATIC_FILL = 0.62
// Each frame closes this share of the gap to the scroll position, so the liquid settles rather than jumps.
const SMOOTHING = 0.14

// The glass, in viewBox units: open at the top (y 34), resting on a rounded base (y 313 inside). The level maths in
// globals.css (.glass-level) uses the same 313 and 279 (313 - 34).
const INNER = 'M37 34 L51 300 Q52 313 66 313 L174 313 Q188 313 189 300 L203 34 Z'
const OUTER = 'M30 30 L45 302 Q46 320 64 320 L176 320 Q194 320 195 302 L210 30'

/** Two periods of a gentle wave, wide enough to slide sideways under the glass without showing an edge. */
const WAVE = 'M0 0 Q25 -5 50 0 T100 0 T150 0 T200 0 T250 0 T300 0 T350 0 T400 0'
const WAVE_BODY = `${WAVE} V330 H0 Z`

const BUBBLES = [
  { cx: 82, r: 2.5, delay: '0s', duration: '6s' },
  { cx: 128, r: 2, delay: '2.2s', duration: '5s' },
  { cx: 160, r: 3, delay: '3.8s', duration: '7s' },
]

/**
 * A cold-brew style glass that fills with the site's blue-to-violet as the visitor scrolls past it, and empties
 * again on the way back up. The level follows the glass's own position in the viewport, eased each animation frame;
 * it never captures or lengthens the scroll. The waves, ice and bubbles are CSS animations that pause off screen.
 * Reduced motion (and no JavaScript) shows a still, well-filled glass. Decorative, so hidden from assistive tech.
 */
export function GlassFill({ className = '' }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = root.current
    if (!svg || typeof window.matchMedia !== 'function') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = true
    let current = MIN_FILL
    let target = MIN_FILL

    // 0 as the glass enters at the bottom of the screen, 1 as its top reaches the top quarter.
    function progress() {
      const box = svg!.getBoundingClientRect()
      const span = window.innerHeight * 0.75 + box.height
      return Math.min(Math.max((window.innerHeight - box.top) / span, 0), 1)
    }

    function level() {
      return MIN_FILL + (MAX_FILL - MIN_FILL) * progress()
    }

    function step() {
      frame = 0
      current += (target - current) * SMOOTHING
      if (Math.abs(target - current) < 0.0008) current = target
      svg!.style.setProperty('--fill', current.toFixed(4))
      if (current !== target) frame = requestAnimationFrame(step)
    }

    function onScroll() {
      if (!visible || reduced.matches) return
      target = level()
      if (!frame) frame = requestAnimationFrame(step)
    }

    function apply() {
      cancelAnimationFrame(frame)
      frame = 0
      if (reduced.matches) {
        svg!.style.setProperty('--fill', String(STATIC_FILL))
        return
      }
      current = target = level()
      svg!.style.setProperty('--fill', current.toFixed(4))
    }

    // Off screen, the animations pause and scroll work is skipped; on return the level catches up.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      svg.dataset.paused = visible ? 'false' : 'true'
      if (visible) onScroll()
    })
    observer.observe(svg)

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    reduced.addEventListener?.('change', apply)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced.removeEventListener?.('change', apply)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <svg ref={root} data-glass viewBox="0 0 240 350" aria-hidden="true" focusable="false" className={`glass-fill overflow-visible ${className}`}>
      <defs>
        <clipPath id="glass-inside">
          <path d={INNER} />
        </clipPath>
        <linearGradient id="glass-liquid" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B8CFF" />
          <stop offset="35%" stopColor="#2D5BFF" />
          <stop offset="100%" stopColor="#6A3FF0" />
        </linearGradient>
        <linearGradient id="glass-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#E3E9FF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="glass-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1E2878" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1E2878" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glass-glow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#2D5BFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#6A3FF0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft light behind the glass, and its shadow on the surface it stands on. */}
      <ellipse cx="120" cy="190" rx="140" ry="170" fill="url(#glass-glow)" />
      <ellipse cx="120" cy="330" rx="96" ry="10" fill="url(#glass-shadow)" />

      {/* The glass body: a faint frosted fill behind the liquid. */}
      <path d={INNER} fill="url(#glass-body)" />

      {/* The liquid, ice and bubbles all move with the surface level, clipped to the inside of the glass. */}
      <g clipPath="url(#glass-inside)">
        <g className="glass-level">
          <g className="glass-wave-back max-sm:hidden">
            <path d={WAVE_BODY} fill="#6A3FF0" fillOpacity="0.45" />
          </g>
          <g className="glass-wave-front">
            <path d={WAVE_BODY} fill="url(#glass-liquid)" />
            <path d={WAVE} fill="none" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
          </g>
          <g className="glass-ice">
            <rect x="74" y="-14" width="34" height="30" rx="7" transform="rotate(-12 91 1)" fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeOpacity="0.8" />
            <rect x="126" y="-10" width="28" height="26" rx="6" transform="rotate(14 140 3)" fill="#FFFFFF" fillOpacity="0.3" stroke="#FFFFFF" strokeOpacity="0.75" />
          </g>
          <g className="max-sm:hidden" fill="#FFFFFF" fillOpacity="0.55">
            {BUBBLES.map((bubble) => (
              <circle
                key={bubble.cx}
                className="glass-bubble"
                cx={bubble.cx}
                cy={260}
                r={bubble.r}
                style={{ animationDelay: bubble.delay, animationDuration: bubble.duration }}
              />
            ))}
          </g>
        </g>
      </g>

      {/* Glass edges and highlights over the liquid. */}
      <path d={OUTER} fill="none" stroke="#0A1433" strokeOpacity="0.16" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="120" cy="31" rx="90" ry="7" fill="none" stroke="#0A1433" strokeOpacity="0.14" strokeWidth="1.2" />
      <ellipse cx="120" cy="31" rx="88" ry="5.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" />
      <path d="M50 64 L62 292" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
      <path d="M186 80 L178 250" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M64 316 L176 316" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
