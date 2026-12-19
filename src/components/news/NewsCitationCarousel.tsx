import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { MediaAsset } from '@/data/content-types'
import { cn } from '@/lib/utils'

type NewsCitationCarouselProps = {
  images: MediaAsset[]
  label: string
}

export function NewsCitationCarousel({
  images,
  label,
}: NewsCitationCarouselProps) {
  const [index, setIndex] = useState(0)
  const active = images[index]
  const count = images.length

  if (!active) return null

  return (
    <div
      className="border border-border/70 bg-soft-sage/40 outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        setIndex((current) =>
          event.key === 'ArrowLeft'
            ? (current - 1 + count) % count
            : (current + 1) % count,
        )
      }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3 sm:px-5">
        <p className="text-sm text-muted-foreground">
          Citation {index + 1} of {count}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous citation"
            onClick={() => setIndex((current) => (current - 1 + count) % count)}
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next citation"
            onClick={() => setIndex((current) => (current + 1) % count)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

      <figure className="bg-background px-3 py-4 sm:px-6 sm:py-6">
        <img
          src={active.src}
          alt={active.alt}
          className="mx-auto h-auto w-full max-w-lg object-contain"
        />
        <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
          {active.alt}
        </figcaption>
      </figure>

      <div
        className="flex flex-wrap justify-center gap-2 px-4 pb-4"
        role="tablist"
        aria-label="Choose a citation"
      >
        {images.map((image, imageIndex) => (
          <button
            key={image.path}
            type="button"
            role="tab"
            aria-selected={imageIndex === index}
            aria-label={`Show citation ${imageIndex + 1}`}
            onClick={() => setIndex(imageIndex)}
            className={cn(
              'h-16 w-12 overflow-hidden border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold sm:h-20 sm:w-14',
              imageIndex === index
                ? 'border-forest-green'
                : 'border-border/70 opacity-70 hover:opacity-100',
            )}
          >
            <img
              src={image.src}
              alt=""
              className="size-full object-cover object-top"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
