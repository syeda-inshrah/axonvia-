'use client'

import { useId, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Plus } from 'lucide-react'
import { TiltCard } from '@/components/ui/TiltCard'

type Service = {
  title: string
  description: string
  examples: readonly string[]
  links: readonly { href: string; label: string }[]
}

/**
 * A service card that expands to show what's included. The toggle is a real button (keyboard, touch and screen
 * readers get aria-expanded), the panel opens by animating its grid row from 0fr to 1fr (no layout measuring in
 * script), and while closed it is inert so its content can't be tabbed into. The links to the in-depth pages stay
 * visible at all times. Reduced motion: the panel opens instantly. On the services page, `visual` adds an
 * illustration and `feature` makes the larger lead card, which starts open.
 */
export function ServiceCard({
  service,
  icon,
  visual,
  feature = false,
}: {
  service: Service
  icon: ReactNode
  visual?: ReactNode
  feature?: boolean
}) {
  const [open, setOpen] = useState(feature)
  const panelId = useId()

  return (
    <TiltCard className={`flex flex-col ${feature ? 'p-7 md:p-10' : 'p-7'} ${open ? 'border-[var(--border-glow)]!' : ''}`}>
      {icon}
      <h3 className={`mt-6 font-semibold text-[var(--text-primary)] ${feature ? 'text-2xl md:text-4xl' : 'text-xl'}`}>{service.title}</h3>
      <p
        className={`mt-3 leading-relaxed text-[var(--text-secondary)] ${feature ? 'max-w-[32rem] md:text-lg' : 'text-[0.9375rem]'}`}
      >
        {service.description}
      </p>
      {visual}

      <div className="mt-auto pt-5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-11 w-full items-center justify-between gap-3 border-t border-[var(--rule)] pt-4 text-left text-sm font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-cyan)]"
        >
          What&rsquo;s included
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              open
                ? 'rotate-45 border-transparent bg-[image:var(--accent-gradient)] text-white'
                : 'border-[var(--rule-strong)] text-[var(--accent-cyan)]'
            }`}
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
          </span>
        </button>

        <div
          id={panelId}
          data-service-panel
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <ul className="space-y-2 pt-4">
              {service.examples.map((example) => (
                <li key={example} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                  {example}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {service.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-cyan)]"
            >
              {link.label}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </TiltCard>
  )
}
