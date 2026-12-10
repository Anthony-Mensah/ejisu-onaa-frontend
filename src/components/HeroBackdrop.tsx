import { KenteAccent } from '@/components/KenteAccent'
import { brand } from '@/data/brand'
import type { MediaAsset } from '@/data/content-types'
import { cn } from '@/lib/utils'

type HeroBackdropProps = {
  /** Primary photography plane (landscape or page-specific still). */
  image: Pick<MediaAsset, 'src' | 'alt'>
  /** Prefer high fetch priority on above-the-fold heroes. */
  priority?: boolean
  className?: string
}

/**
 * Shared hero atmosphere: photography + Kente cloth layers + forest overlays.
 * Used by the homepage hero and all PageHero introductions.
 */
export function HeroBackdrop({
  image,
  priority = false,
  className,
}: HeroBackdropProps) {
  const kente = brand.kente

  return (
    <div className={cn('absolute inset-0', className)}>
      <img
        src={image.src}
        alt={image.alt}
        className="absolute inset-0 size-full object-cover"
        fetchPriority={priority ? 'high' : undefined}
      />

      {/* Soft Kente cloth wash — lower field (desktop) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[48%] overflow-hidden md:block"
        aria-hidden
      >
        <img
          src={kente.src}
          alt=""
          className="size-full object-cover object-left-bottom opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-green/65 via-forest-green/30 to-transparent" />
      </div>

      {/* Stronger Kente panel — right edge */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(46%,32rem)] overflow-hidden md:block"
        aria-hidden
      >
        <img
          src={kente.src}
          alt=""
          className="size-full scale-105 object-cover object-left-bottom"
        />
        <div className="absolute inset-0 bg-linear-to-l from-transparent via-forest-green/10 to-forest-green/75" />
      </div>

      {/* Mobile: Kente wash along the bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] overflow-hidden md:hidden"
        aria-hidden
      >
        <img
          src={kente.src}
          alt=""
          className="size-full object-cover object-left-bottom opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-green via-forest-green/70 to-transparent" />
      </div>

      <div
        className="absolute inset-0 bg-linear-to-r from-forest-green/95 via-forest-green/80 to-forest-green/40 md:to-forest-green/25"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-forest-green/90 via-transparent to-forest-green/35"
        aria-hidden
      />

      <KenteAccent className="absolute inset-x-0 bottom-0 z-10" />
    </div>
  )
}
