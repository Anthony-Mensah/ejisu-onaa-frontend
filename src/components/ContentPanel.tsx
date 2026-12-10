import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type ContentPanelProps = {
  eyebrow?: string
  title?: string
  children: ReactNode
  className?: string
  tone?: 'ivory' | 'sage' | 'forest'
}

const toneClass = {
  ivory: 'bg-card text-card-foreground ring-border/20',
  sage: 'bg-soft-sage text-foreground ring-transparent',
  forest: 'bg-forest-green text-warm-ivory ring-transparent',
} as const

const mutedToneClass = {
  ivory: 'text-muted-foreground',
  sage: 'text-muted-foreground',
  forest: 'text-warm-ivory/75',
} as const

const titleToneClass = {
  ivory: 'text-foreground',
  sage: 'text-foreground',
  forest: 'text-warm-ivory',
} as const

const eyebrowToneClass = {
  ivory: 'text-heritage-gold',
  sage: 'text-forest-green',
  forest: 'text-heritage-gold',
} as const

/**
 * Calm editorial content surface — not a default card grid tile.
 */
export function ContentPanel({
  eyebrow,
  title,
  children,
  className,
  tone = 'ivory',
}: ContentPanelProps) {
  return (
    <aside
      className={cn(
        'rounded-lg p-6 ring-1 sm:p-8',
        toneClass[tone],
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'text-eyebrow mb-3 font-sans uppercase',
            eyebrowToneClass[tone],
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h3
          className={cn(
            'font-heading text-subheading mb-4',
            titleToneClass[tone],
          )}
        >
          {title}
        </h3>
      ) : null}
      <div className={cn('text-body-sm space-y-3', mutedToneClass[tone])}>
        {children}
      </div>
    </aside>
  )
}
