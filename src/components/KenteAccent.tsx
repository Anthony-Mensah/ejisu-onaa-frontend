import { brand } from '@/data/brand'
import { cn } from '@/lib/utils'

type KenteAccentProps = {
  className?: string
  /** Thin geometric band using brand colours only. */
  variant?: 'band' | 'edge'
}

/**
 * Restrained Kente-inspired decorative accent.
 * Uses palette-derived geometry — not a busy full-bleed pattern.
 */
export function KenteAccent({
  className,
  variant = 'band',
}: KenteAccentProps) {
  return (
    <div
      className={cn(
        'pointer-events-none bg-kente-band',
        variant === 'band' ? 'h-1.5 w-full' : 'h-full w-2',
        className,
      )}
      role="presentation"
      aria-hidden
    />
  )
}

type KentePanelProps = {
  className?: string
  /** Optional object-position to favour textile detail in the frame. */
  objectPosition?: string
}

/**
 * Photography panel for Kente / heritage textile atmosphere.
 */
export function KentePanel({
  className,
  objectPosition = '25% 40%',
}: KentePanelProps) {
  return (
    <figure className={cn('overflow-hidden', className)}>
      <img
        src={brand.kente.src}
        alt={brand.kente.alt}
        className="size-full object-cover"
        style={{ objectPosition }}
        loading="lazy"
      />
      <figcaption className="sr-only">{brand.kente.credit}</figcaption>
    </figure>
  )
}
