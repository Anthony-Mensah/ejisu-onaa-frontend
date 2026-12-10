import { Link } from 'react-router-dom'

import { brand } from '@/data/brand'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  className?: string
  /** Show accompanying initiative wordmark beside the official mark. */
  showWordmark?: boolean
  /** Render as a non-interactive mark (e.g. within another link or heading). */
  as?: 'link' | 'span'
  /** Contrast treatment for light or dark surfaces. */
  tone?: 'default' | 'on-dark'
  /** Visual size for header vs footer contexts. */
  size?: 'sm' | 'md' | 'lg'
}

const sizeClass = {
  sm: 'h-10',
  md: 'h-11 md:h-12',
  lg: 'h-14 md:h-16',
} as const

/**
 * Official brand mark for Ejisu Onaa Development Initiative.
 * Uses the centralised logo path from `src/data/brand.ts`.
 */
export function BrandLogo({
  className,
  showWordmark = true,
  as = 'link',
  tone = 'default',
  size = 'md',
}: BrandLogoProps) {
  const onDark = tone === 'on-dark'

  const content = (
    <>
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-sm bg-white',
          onDark && 'ring-1 ring-warm-ivory/15',
        )}
      >
        <img
          src={brand.logo.src}
          alt=""
          className={cn('w-auto object-contain object-center', sizeClass[size])}
          decoding="async"
        />
      </span>
      {showWordmark ? (
        <span
          className={cn(
            'hidden min-[28rem]:flex flex-col border-l pl-3',
            onDark ? 'border-warm-ivory/20' : 'border-border',
          )}
        >
          <span
            className={cn(
              'font-heading text-[0.9375rem] leading-none font-semibold tracking-[-0.01em] md:text-[1.0625rem]',
              onDark ? 'text-warm-ivory' : 'text-forest-green',
            )}
          >
            {site.shortName}
          </span>
          <span
            className={cn(
              'mt-1 block text-[0.625rem] font-medium tracking-[0.14em] uppercase',
              onDark ? 'text-heritage-gold/85' : 'text-muted-foreground',
            )}
          >
            Development Initiative
          </span>
        </span>
      ) : null}
    </>
  )

  const classes = cn(
    'inline-flex items-center gap-0 transition-opacity duration-200 hover:opacity-90 focus-visible:opacity-100',
    className,
  )

  if (as === 'span') {
    return (
      <span className={classes} aria-label={site.name}>
        {content}
      </span>
    )
  }

  return (
    <Link to="/" className={classes} aria-label={site.name}>
      {content}
      <span className="sr-only">{brand.logo.alt}</span>
    </Link>
  )
}
