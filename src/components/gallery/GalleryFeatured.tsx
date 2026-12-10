import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { Badge } from '@/components/ui/badge'
import { getFeaturedGalleryItem } from '@/data/gallery'

type GalleryFeaturedProps = {
  onOpen: (id: string) => void
}

export function GalleryFeatured({ onOpen }: GalleryFeaturedProps) {
  const item = getFeaturedGalleryItem()

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <p className="text-eyebrow text-heritage-gold uppercase">
            Featured visual
          </p>
        </Reveal>

        <Reveal className="mt-6" delay={0.04}>
          <article className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <button
              type="button"
              onClick={() => onOpen(item.id)}
              className="group relative col-span-full block aspect-[16/10] overflow-hidden bg-soft-sage text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold lg:col-span-8 lg:aspect-[5/4]"
            >
              <img
                src={item.image.src}
                alt={item.image.alt}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="sr-only">Open featured image: {item.title}</span>
            </button>

            <div className="lg:col-span-4 lg:pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                <Badge variant="outline">Authentic</Badge>
              </div>
              <h2 className="font-heading mt-5 text-3xl text-foreground md:text-4xl">
                {item.title}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                {item.caption}
              </p>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="mt-6 text-sm font-medium text-forest-green underline decoration-heritage-gold/40 underline-offset-[0.28em] transition-colors hover:decoration-heritage-gold"
              >
                View larger
              </button>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}
