import { useEffect, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import type { GalleryItem } from '@/data/gallery'

type GalleryVideoDialogProps = {
  item: GalleryItem | null
  onClose: () => void
}

/**
 * Dedicated video playback for gallery video items.
 * No autoplay with sound — user starts playback via native controls.
 */
export function GalleryVideoDialog({ item, onClose }: GalleryVideoDialogProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const open = Boolean(item?.mediaType === 'video' && item.video)

  useEffect(() => {
    if (!open) {
      videoRef.current?.pause()
    }
  }, [open, item?.id])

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
        {item?.video ? (
          <>
            <DialogTitle className="sr-only">{item.title}</DialogTitle>
            <DialogDescription className="sr-only">
              {item.caption}
            </DialogDescription>

            <div className="bg-charcoal">
              <video
                ref={videoRef}
                className="mx-auto max-h-[min(68svh,40rem)] w-full bg-charcoal"
                controls
                playsInline
                preload="metadata"
                poster={item.poster?.src ?? item.image.src}
                controlsList="nodownload"
              >
                <source src={item.video.src} type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>

            <div className="space-y-3 px-5 py-5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                <Badge variant="outline">Video</Badge>
                <Badge variant="outline">Authentic</Badge>
              </div>
              <h3 className="font-heading text-xl text-foreground sm:text-2xl">
                {item.title}
              </h3>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                {item.caption}
              </p>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
