import { useEffect, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import type { GalleryItem } from '@/data/gallery'

type GalleryLightboxProps = {
  /** Image items only — videos use GalleryVideoDialog. */
  items: GalleryItem[]
  activeId: string | null
  onClose: () => void
  onNavigate: (id: string) => void
}

export function GalleryLightbox({
  items,
  activeId,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const imageItems = useMemo(
    () => items.filter((item) => item.mediaType === 'image'),
    [items],
  )
  const index = imageItems.findIndex((item) => item.id === activeId)
  const active = index >= 0 ? imageItems[index] : null
  const open = Boolean(active)

  useEffect(() => {
    if (!open || !active) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const current = imageItems.findIndex((item) => item.id === activeId)
      if (current < 0) return
      const nextIndex =
        event.key === 'ArrowLeft'
          ? (current - 1 + imageItems.length) % imageItems.length
          : (current + 1) % imageItems.length
      onNavigate(imageItems[nextIndex].id)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, active, activeId, imageItems, onNavigate])

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <DialogContent
        showCloseButton
        overlayClassName="bg-forest-green/88 supports-backdrop-filter:backdrop-blur-sm"
        className="max-h-[min(92svh,56rem)] w-[min(96vw,72rem)] max-w-[min(96vw,72rem)] gap-0 overflow-hidden rounded-lg border-0 bg-background p-0 ring-0 sm:max-w-[min(96vw,72rem)]"
      >
        {active ? (
          <>
            <DialogTitle className="sr-only">{active.title}</DialogTitle>
            <DialogDescription className="sr-only">
              {active.caption}
            </DialogDescription>

            <div className="relative bg-charcoal">
              <img
                src={active.image.src}
                alt={active.image.alt}
                className="mx-auto max-h-[min(68svh,40rem)] w-full object-contain"
              />

              {imageItems.length > 1 ? (
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="absolute top-1/2 left-3 -translate-y-1/2 bg-warm-ivory/95 text-foreground hover:bg-warm-ivory"
                    onClick={() =>
                      onNavigate(
                        imageItems[
                          (index - 1 + imageItems.length) % imageItems.length
                        ].id,
                      )
                    }
                    aria-label="Previous image"
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="absolute top-1/2 right-3 -translate-y-1/2 bg-warm-ivory/95 text-foreground hover:bg-warm-ivory"
                    onClick={() =>
                      onNavigate(
                        imageItems[(index + 1) % imageItems.length].id,
                      )
                    }
                    aria-label="Next image"
                  >
                    <ChevronRight />
                  </Button>
                </>
              ) : null}
            </div>

            <div className="space-y-3 px-5 py-5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{active.category}</Badge>
                <Badge variant="outline">Authentic</Badge>
                {imageItems.length > 1 ? (
                  <span className="text-xs text-muted-foreground">
                    {index + 1} / {imageItems.length}
                  </span>
                ) : null}
              </div>
              <h3 className="font-heading text-xl text-foreground sm:text-2xl">
                {active.title}
              </h3>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                {active.caption}
              </p>
              {active.credit || active.image.credit ? (
                <p className="text-xs tracking-wide text-muted-foreground uppercase">
                  {active.credit ?? active.image.credit}
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
