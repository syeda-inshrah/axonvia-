'use client'

import { useEffect, useRef } from 'react'
import { buildNetwork, type Network } from '@/lib/network'

type Pulse = { edge: number; forward: boolean; t: number }
type Globe = { x: number; y: number; radius: number }

const VIOLET = [122, 77, 255] as const
const BLUE = [45, 91, 255] as const
// The network moves at a quarter of the page's speed, which is what gives the background its depth.
const PARALLAX = 0.25
const PULSE_SPEED = 80 // px per second

const clamp = (v: number) => Math.min(1, Math.max(0, v))

/** A soft round glow, drawn once and stamped wherever light is needed (far cheaper than a gradient each time). */
function glowSprite(rgb: string) {
  const size = 48
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const ctx = sprite.getContext('2d')
  if (ctx) {
    const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    glow.addColorStop(0, `rgba(${rgb},0.85)`)
    glow.addColorStop(0.25, `rgba(${rgb},0.35)`)
    glow.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, size, size)
  }
  return sprite
}

/**
 * The page's living background: thin lavender lines between softly glowing points, with light pulses running along
 * them. One canvas, fixed behind everything, whose endless pattern eases along with the scroll, so sections flow into
 * each other. Lines are strongest in the side margins, quieter behind the text column and almost absent behind the
 * hero globe. Phones get fewer points at 30 frames a second; it pauses in hidden tabs; with reduced motion it is a
 * single still picture.
 */
export function NetworkField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const violetGlow = glowSprite(VIOLET.join(','))
    const blueGlow = glowSprite(BLUE.join(','))
    let width = 0
    let height = 0
    let repeat = 0
    let small = false
    let network: Network = { nodes: [], edges: [], links: [] }
    let pulses: Pulse[] = []
    let globe: Globe | null = null
    let eased = window.scrollY
    let time = 0
    let last = 0
    let frame = 0
    let px = new Float32Array(0)
    let py = new Float32Array(0)

    function measure() {
      const w = canvas!.clientWidth
      const h = canvas!.clientHeight
      // The hero globe's resting place on the page; its wrapper is never transformed, unlike the globe itself.
      const core = document.querySelector('[data-hero-core]')?.parentElement?.getBoundingClientRect()
      globe = core ? { x: core.left + core.width / 2, y: core.top + window.scrollY + core.height / 2, radius: core.width * 0.42 } : null
      if (w === width && h === height) return
      width = w
      height = h
      small = w < 768
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx!.lineWidth = 1
      ctx!.lineCap = 'round'
      repeat = h * 1.3
      network = buildNetwork(w, repeat, small ? 150 : 190)
      px = new Float32Array(network.nodes.length)
      py = new Float32Array(network.nodes.length)
      const count = small ? 5 : 11
      pulses = Array.from({ length: count }, (_, i) => ({
        edge: Math.floor((i / count) * network.edges.length),
        forward: i % 2 === 0,
        t: (i * 0.37) % 1,
      }))
    }

    /** How strongly to draw at a point of the screen. */
    function presence(x: number, y: number, scroll: number) {
      const margin = small ? 0.35 : clamp((Math.abs(x - width / 2) / width - 0.26) / 0.2)
      let value = 0.5 + 0.5 * margin
      if (globe) {
        const far = Math.hypot(x - globe.x, y + scroll - globe.y) / globe.radius
        value *= 0.12 + 0.88 * clamp((far - 0.95) / 0.35)
      }
      return value
    }

    function advance(pulse: Pulse, dt: number) {
      const { a, b, wrap } = network.edges[pulse.edge]
      pulse.t += (PULSE_SPEED * dt) / Math.max(40, Math.hypot(px[b] - px[a], py[b] + wrap * repeat - py[a]))
      if (pulse.t < 1) return
      // Arrived: carry on along another of this point's lines, or turn back at a dead end.
      const node = pulse.forward ? b : a
      const options = network.links[node].filter((edge) => edge !== pulse.edge)
      if (options.length) pulse.edge = options[Math.floor(Math.random() * options.length)]
      pulse.forward = network.edges[pulse.edge].a === node
      pulse.t = 0
    }

    function draw(moving: boolean) {
      const scroll = window.scrollY
      const { nodes, edges } = network
      ctx!.clearRect(0, 0, width, height)
      nodes.forEach((node, i) => {
        px[i] = node.x + Math.sin(time * 0.35 + node.phase) * 9
        py[i] = node.y + Math.cos(time * 0.28 + node.phase * 1.7) * 9
      })
      // The lines lean from violet towards the brand blue and back as the page goes by.
      const lean = 0.22 - 0.22 * Math.cos((eased / Math.max(1, height)) * 0.9)
      const line = VIOLET.map((v, i) => Math.round(v + (BLUE[i] - v) * lean)).join(',')
      const offset = (eased * PARALLAX) % repeat

      for (let copy = -1; copy <= 1; copy++) {
        const top = copy * repeat - offset
        if (top > height + 20 || top + repeat * 1.3 < -20) continue

        for (const { a, b, wrap } of edges) {
          const y1 = py[a] + top
          const y2 = py[b] + top + wrap * repeat
          if (Math.max(y1, y2) < 0 || Math.min(y1, y2) > height) continue
          const alpha = 0.3 * presence((px[a] + px[b]) / 2, (y1 + y2) / 2, scroll)
          ctx!.strokeStyle = `rgba(${line},${alpha.toFixed(3)})`
          ctx!.beginPath()
          ctx!.moveTo(px[a], y1)
          ctx!.lineTo(px[b], y2)
          ctx!.stroke()
        }

        for (let i = 0; i < nodes.length; i++) {
          const y = py[i] + top
          if (y < -20 || y > height + 20) continue
          const strength = presence(px[i], y, scroll)
          const breath = 0.5 + 0.5 * Math.sin(time * 0.9 + nodes[i].phase)
          const size = 20 + breath * 10
          ctx!.globalAlpha = strength * (0.4 + breath * 0.3)
          ctx!.drawImage(violetGlow, px[i] - size / 2, y - size / 2, size, size)
          ctx!.globalAlpha = strength * 0.75
          ctx!.fillStyle = `rgb(${line})`
          ctx!.beginPath()
          ctx!.arc(px[i], y, 1.7, 0, Math.PI * 2)
          ctx!.fill()
        }
        ctx!.globalAlpha = 1

        if (!moving) continue
        for (const pulse of pulses) {
          const { a, b, wrap } = edges[pulse.edge]
          const [x1, y1, x2, y2] = pulse.forward
            ? [px[a], py[a] + top, px[b], py[b] + top + wrap * repeat]
            : [px[b], py[b] + top + wrap * repeat, px[a], py[a] + top]
          const x = x1 + (x2 - x1) * pulse.t
          const y = y1 + (y2 - y1) * pulse.t
          if (y < -30 || y > height + 30) continue
          const from = Math.max(0, pulse.t - 0.35)
          const tx = x1 + (x2 - x1) * from
          const ty = y1 + (y2 - y1) * from
          // Fade in and out at the points, so a pulse passes from line to line without a visible jump.
          ctx!.globalAlpha = presence(x, y, scroll) * clamp(pulse.t * 6) * clamp((1 - pulse.t) * 6 + 0.35)
          const trail = ctx!.createLinearGradient(tx, ty, x, y)
          trail.addColorStop(0, `rgba(${line},0)`)
          trail.addColorStop(1, `rgba(${line},0.85)`)
          ctx!.strokeStyle = trail
          ctx!.lineWidth = 1.5
          ctx!.beginPath()
          ctx!.moveTo(tx, ty)
          ctx!.lineTo(x, y)
          ctx!.stroke()
          ctx!.lineWidth = 1
          ctx!.drawImage(blueGlow, x - 9, y - 9, 18, 18)
        }
        ctx!.globalAlpha = 1
      }
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (small && now - last < 30) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt
      // Ease after the scroll position, never lagging more than one screen (a jump to an anchor stays calm).
      const scroll = window.scrollY
      eased = Math.min(scroll + height, Math.max(scroll - height, eased))
      eased += (scroll - eased) * (1 - Math.exp(-dt * 7))
      for (const pulse of pulses) advance(pulse, dt)
      draw(true)
    }

    function update() {
      cancelAnimationFrame(frame)
      frame = 0
      measure()
      if (reduced?.matches) {
        eased = 0
        draw(false)
        canvas!.dataset.networkField = 'still'
      } else if (!document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
        canvas!.dataset.networkField = 'running'
      }
    }

    // Start once the browser is idle, so the headline and its entrance come first.
    const idle = typeof window.requestIdleCallback === 'function'
    const pending = idle ? window.requestIdleCallback(update, { timeout: 1500 }) : window.setTimeout(update, 300)
    const observer = new ResizeObserver(() => {
      if (canvas.dataset.networkField) update()
    })
    observer.observe(canvas)
    reduced?.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)

    return () => {
      if (idle) window.cancelIdleCallback(pending)
      else window.clearTimeout(pending)
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced?.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // 100lvh: the canvas keeps its size while a phone's address bar slides in and out.
  return (
    <canvas
      ref={ref}
      data-network-field=""
      className="absolute inset-x-0 top-0 h-[100lvh] w-full opacity-0 transition-opacity duration-1000 data-[network-field=running]:opacity-100 data-[network-field=still]:opacity-100 motion-reduce:transition-none"
    />
  )
}
