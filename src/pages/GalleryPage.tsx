import { useCallback, useMemo, useState } from 'react'

import { GalleryCta } from '@/components/gallery/GalleryCta'
import { GalleryFeatured } from '@/components/gallery/GalleryFeatured'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { PageHero } from '@/components/PageHero'
import {
  getAllGalleryItems,
  getFeaturedGalleryItem,
} from '@/data/gallery'

export function GalleryPage() {
  const [activeId, setActiveId] = useState<string | null>(null)

  const allItems = useMemo(() => getAllGalleryItems(), [])

  const onOpen = useCallback((id: string) => {
    setActiveId(id)
  }, [])

  const onClose = useCallback(() => {
    setActiveId(null)
  }, [])

  const onNavigate = useCallback(
    (id: string) => {
      if (allItems.some((item) => item.id === id)) {
        setActiveId(id)
      }
    },
    [allItems],
  )

  const featured = getFeaturedGalleryItem()

  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="A closer look at Ejisu Onaa."
        description="A visual archive of community engagements, housing development, infrastructure and agriculture — drawn from authentic photographs and video."
        image={featured.image}
        size="editorial"
      />
      <GalleryFeatured onOpen={onOpen} />
      <GalleryGrid
        activeId={activeId}
        onOpen={onOpen}
        onClose={onClose}
        onNavigate={onNavigate}
      />
      <GalleryCta />
    </main>
  )
}
