import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import { Badge } from '@/components/ui/badge'
import {
  filterStoriesByCategory,
  getActiveNewsCategories,
  getListingStories,
  storyPath,
  type NewsCategory,
  type NewsStory,
} from '@/data/news'
import { cn } from '@/lib/utils'

function CategoryFilters({
  active,
  onChange,
  categories,
}: {
  active: NewsCategory
  onChange: (category: NewsCategory) => void
  categories: NewsCategory[]
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter updates by category"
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

function StoryCard({
  story,
  featuredRow = false,
}: {
  story: NewsStory
  featuredRow?: boolean
}) {
  const href = storyPath(story.slug)
  const citationCard = story.imageFit === 'contain'

  return (
    <article
      className={cn(
        'group h-full border-t border-border/80 pt-7',
        (featuredRow || citationCard) &&
          'md:grid md:grid-cols-12 md:items-center md:gap-10 md:border-t-heritage-gold/50 md:pt-10',
      )}
    >
      <Link
        to={href}
        className={cn(
          'relative block overflow-hidden bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold',
          citationCard
            ? 'aspect-[3/4] bg-soft-sage md:order-2 md:col-span-4 md:col-start-9 md:aspect-[3/4] md:max-h-[22rem]'
            : featuredRow
              ? 'aspect-[16/10] md:col-span-6 md:aspect-[5/4]'
              : 'aspect-[16/10]',
        )}
      >
        <img
          src={story.featuredImage.src}
          alt={story.featuredImage.alt}
          loading="lazy"
          className={
            story.imageFit === 'contain'
              ? 'size-full object-contain p-3'
              : 'size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
          }
        />
      </Link>

      <div
        className={cn(
          'flex flex-col pt-5',
          citationCard && 'md:order-1 md:col-span-7 md:col-start-1 md:pt-0',
          featuredRow && !citationCard && 'md:col-span-6 md:pt-0',
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{story.category}</Badge>
        </div>
        <h3
          className={cn(
            'font-heading mt-4 text-foreground',
            featuredRow ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
          )}
        >
          <Link
            to={href}
            className="transition-colors hover:text-forest-green"
          >
            {story.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
          {story.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-muted-foreground">{story.dateLabel}</p>
          <TextLink to={href}>Read more</TextLink>
        </div>
      </div>
    </article>
  )
}

export function NewsListing() {
  const categories = useMemo(() => getActiveNewsCategories(), [])
  const [category, setCategory] = useState<NewsCategory>('All')
  const allListing = useMemo(() => getListingStories(), [])
  const stories = useMemo(
    () => filterStoriesByCategory(allListing, category),
    [allListing, category],
  )

  return (
    <section className="bg-soft-sage/35 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Latest updates"
            title="Notes from the initiative."
            description="Verified community and development updates from Ejisu Onaa. Filter by theme, or open a story for the full article."
          />
        </Reveal>

        <Reveal className="mt-8" delay={0.04}>
          <CategoryFilters
            active={category}
            onChange={setCategory}
            categories={categories}
          />
        </Reveal>

        {stories.length === 0 ? (
          <Reveal className="mt-12" delay={0.06}>
            <div
              className="border border-dashed border-forest-green/25 bg-background px-6 py-16 text-center"
              role="status"
            >
              <p className="font-heading text-2xl text-foreground">
                No updates in this category yet.
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Stories for “{category}” will appear here when approved material
                is published. Choose another category or view all updates.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="mt-6 text-sm font-medium text-forest-green underline decoration-heritage-gold/50 underline-offset-[0.28em] hover:decoration-heritage-gold"
              >
                Show all updates
              </button>
            </div>
          </Reveal>
        ) : (
          <RevealGroup className="mt-4 flex flex-col gap-10">
            {stories.map((story) => (
              <RevealItem key={story.id}>
                <StoryCard
                  story={story}
                  featuredRow={stories.length === 1 || story === stories[0]}
                />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </Container>
    </section>
  )
}
