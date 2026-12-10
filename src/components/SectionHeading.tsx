import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  titleAs?: 'h1' | 'h2' | 'h3'
  size?: 'page' | 'section' | 'display'
  /** Use on forest-green or other dark surfaces. */
  tone?: 'default' | 'on-dark'
}

const titleSizeClass = {
  display: 'text-display',
  page: 'text-page',
  section: 'text-section',
} as const

/**
 * Editorial section opener used across opportunity and content blocks.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  titleAs: TitleTag = 'h2',
  size = 'section',
  tone = 'default',
}: SectionHeadingProps) {
  const onDark = tone === 'on-dark'

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-eyebrow font-sans text-heritage-gold uppercase">
          {eyebrow}
        </p>
      ) : null}
      <TitleTag
        className={cn(
          'font-heading',
          onDark ? 'text-warm-ivory' : 'text-foreground',
          titleSizeClass[size],
          align === 'center' ? 'max-w-3xl' : 'max-w-2xl',
        )}
      >
        {title}
      </TitleTag>
      {description ? (
        <div
          className={cn(
            'text-body',
            onDark ? 'text-warm-ivory/75' : 'text-muted-foreground',
            align === 'center' ? 'mx-auto max-w-2xl' : 'text-measure',
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  )
}
