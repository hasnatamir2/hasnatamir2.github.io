'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionLink from './section-link'
import { cn } from '../lib/utils'

const sections = [
  { name: 'Home', id: 'home' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
]

export type Position = { id: string; progress: number }

// The section under a reading line near the top third of the screen.
export function readPosition(): Position {
  const line = window.innerHeight * 0.4
  const atEnd =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2
  let position: Position = { id: 'home', progress: 0 }

  for (const { id } of sections) {
    const box = document.getElementById(id)?.getBoundingClientRect()
    if (!box || box.top > line) continue
    // Measured from the top of the page for Home, so it starts empty.
    const start = Math.min(line, box.top + window.scrollY)
    const progress = (start - box.top) / (box.height - line + start)
    position = { id, progress: Math.min(Math.max(progress, 0), 1) }
  }

  return atEnd ? { id: 'contact', progress: 1 } : position
}

export default function SectionMap({
  position,
  onNavigate,
}: {
  position: Position
  onNavigate: () => void
}) {
  const reduceMotion = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <nav aria-label='Mobile navigation' className='grid grid-cols-2 gap-2'>
      {sections.map(({ name, id }, index) => {
        const current = position.id === id
        const last = index === sections.length - 1

        return (
          <motion.div
            key={id}
            className={cn('grid', last && 'col-span-2')}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + index * 0.045, duration: 0.32, ease }}
          >
            <SectionLink
              href={`#${id}`}
              onClick={onNavigate}
              aria-current={current ? 'location' : undefined}
              className={cn(
                'relative flex min-h-[52px] items-center justify-between overflow-hidden border border-border px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                current && 'border-primary text-foreground'
              )}
            >
              {current && (
                <motion.span
                  aria-hidden='true'
                  className='absolute inset-0 origin-left border-b-2 border-primary bg-primary/15'
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  // A sliver stays visible at the very start of a section.
                  animate={{ scaleX: Math.max(position.progress, 0.04) }}
                  transition={{ delay: 0.28, duration: 0.7, ease }}
                />
              )}
              <span className='relative'>{name}</span>
              {last && (
                <ArrowUpRight className='relative h-4 w-4' aria-hidden />
              )}
            </SectionLink>
          </motion.div>
        )
      })}
    </nav>
  )
}
