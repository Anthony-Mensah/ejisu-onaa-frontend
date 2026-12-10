import { useMemo, useState } from 'react'
import { Play } from 'lucide-react'

import { Container } from '@/components/Container'
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox'
import { GalleryVideoDialog } from '@/components/gallery/GalleryVideoDialog'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import {
  filterGalleryItems,
  getActiveGalleryCategories,
  getAllGalleryItems,
  getFeaturedGalleryItem,
  getGalleryCollection,
  type GalleryAspect,
  type GalleryCategory,
  type GalleryItem,
} from '@/data/gallery'
import { cn } from '@/lib/utils'

const aspectClass: Record<GalleryAspect, string> = {
  wide: 'aspect-[16/10]',
  tall: 'aspect-[3/4] md:min-h-full md:aspect-auto md:h-full',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
}

const spanClass: Record<GalleryAspect, string> = {
  wide: 'md:col-span-8',
  tall: 'md:col-span-4 md:row-span-2',
  portrait: 'md:col-span-4',
  square: 'md:col-span-4',
}

function CategoryFilters({
  active,
  onChange,
  categories,
}: {
  active: GalleryCategory
  onChange: (category: GalleryCategory) => void
  categories: GalleryCategory[]
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter gallery by category"
    >
      {categories.map((category) => {
        const isActive = category === active
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={cn(
              'border px-3.5 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold',
              isActive
                ? 'border-forest-green bg-forest-green text-warm-ivory'
                : 'border-border bg-transparent text-foreground hover:border-forest-green/40 hover:bg-soft-sage/60',
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

function GalleryTile({
  item,
  onOpen,
}: {
  item: GalleryItem
  onOpen: (id: string) => void
}) {
  const isVideo = item.mediaType === 'video'
  const poster = item.poster ?? item.image

  return (
    <figure
      className={cn(
        'group relative overflow-hidden bg-soft-sage',
        aspectClass[item.aspect],
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        className="absolute inset-0 size-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-heritage-gold"
      >
        <img
          src={poster.src}
          alt={poster.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {isVideo ? (
          <span
            className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-forest-green/85 text-warm-ivory shadow-soft ring-1 ring-warm-ivory/30"
            aria-hidden
          >
            <Play className="size-6 fill-current" />
          </span>
        ) : null}
        <span className="sr-only">
          {isVideo ? `Play video: ${item.title}` : `Open image: ${item.title}`}
        </span>
      </button>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-green/90 via-forest-green/55 to-transparent p-4 pt-16 text-warm-ivory md:p-5 md:pt-20">
        <div className="mb-2 flex flex-wrap gap-1.5">
          <Badge
            variant="outline"
            className="border-warm-ivory/30 bg-forest-green/40 text-[0.625rem] text-warm-ivory"
          >
            {item.category}
          </Badge>
          {isVideo ? (
            <Badge
              variant="outline"
              className="border-warm-ivory/30 bg-forest-green/40 text-[0.625rem] text-warm-ivory"
            >
              Video
            </Badge>
          ) : null}
        </div>
        <p className="font-heading text-lg leading-snug md:text-xl">
          {item.title}
        </p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-warm-ivory/75 md:text-sm">
          {item.caption}
        </p>
      </figcaption>
    </figure>
  )
}

type GalleryGridProps = {
  activeId: string | null
  onOpen: (id: string) => void
  onClose: () => void
  onNavigate: (id: string) => void
}

export function GalleryGrid({
  activeId,
  onOpen,
  onClose,
  onNavigate,
}: GalleryGridProps) {
  const categories = useMemo(() => getActiveGalleryCategories(), [])
  const [category, setCategory] = useState<GalleryCategory>('All')
  const collection = useMemo(() => getGalleryCollection(), [])
  const featured = useMemo(() => getFeaturedGalleryItem(), [])
  const allItems = useMemo(() => getAllGalleryItems(), [])

  const filtered = useMemo(
    () => filterGalleryItems(collection, category),
    [collection, category],
  )

  const activeItem = allItems.find((item) => item.id === activeId) ?? null
  const videoItem =
    activeItem?.mediaType === 'video' ? activeItem : null
  const lightboxActiveId =
    activeItem?.mediaType === 'image' ? activeId : null

  return (
    <section className="bg-soft-sage/35 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Visual archive"
            title="Community, projects and place."
            description="Photographs and video from leadership engagements, housing development, infrastructure and agriculture in Ejisu Onaa."
          />
        </Reveal>

        <Reveal className="mt-8" delay={0.04}>
          <CategoryFilters
            active={category}
            onChange={setCategory}
            categories={categories}
          />
        </Reveal>

        {filtered.length === 0 ? (
          <Reveal className="mt-12" delay={0.06}>
            <div
              className="border border-dashed border-forest-green/25 bg-background px-6 py-16 text-center"
              role="status"
            >
              <p className="font-heading text-2xl text-foreground">
                No media in this category yet.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Approved photographs for “{category}” will appear here when
                available.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="mt-6 text-sm font-medium text-forest-green underline decoration-heritage-gold/50 underline-offset-[0.28em] hover:decoration-heritage-gold"
              >
                Show all media
              </button>
            </div>
          </Reveal>
        ) : (
          <RevealGroup className="mt-10 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            {filtered.map((item) => (
              <RevealItem
                key={item.id}
                className={cn(spanClass[item.aspect], 'min-h-0')}
              >
                <GalleryTile item={item} onOpen={onOpen} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </Container>

      <GalleryLightbox
        items={[featured, ...collection]}
        activeId={lightboxActiveId}
        onClose={onClose}
        onNavigate={onNavigate}
      />
      <GalleryVideoDialog item={videoItem} onClose={onClose} />
    </section>
  )
}
