'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Axonvia's one easing curve: a quick start that settles softly. */
export const EASE = 'expo.out'

/**
 * Runs `setup` only for visitors without a reduced-motion preference (and, if given, matching `extraQuery`, e.g.
 * '(min-width: 768px)'), and reverts everything it created when that stops matching or the component unmounts.
 * Environments without matchMedia get the static page.
 */
export function withMotion(setup: () => void | (() => void), extraQuery?: string) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
  const mm = gsap.matchMedia()
  mm.add(`(prefers-reduced-motion: no-preference)${extraQuery ? ` and ${extraQuery}` : ''}`, setup)
  return () => mm.revert()
}

let watchingPageHeight = false

/**
 * ScrollTrigger measures start/end positions once; content that changes height later (an expanding service card,
 * an FAQ answer, a lazily loaded image) would leave every trigger below it out of step. One ResizeObserver on the
 * page body re-measures, debounced, whenever the page height actually changes. Safe to call more than once.
 */
export function refreshOnPageResize() {
  if (watchingPageHeight || typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return
  watchingPageHeight = true
  let height = document.body.offsetHeight
  let timer: ReturnType<typeof setTimeout> | undefined
  new ResizeObserver(() => {
    if (document.body.offsetHeight === height) return
    height = document.body.offsetHeight
    clearTimeout(timer)
    timer = setTimeout(() => ScrollTrigger.refresh(), 200)
  }).observe(document.body)
}

export { gsap, ScrollTrigger, useGSAP }
