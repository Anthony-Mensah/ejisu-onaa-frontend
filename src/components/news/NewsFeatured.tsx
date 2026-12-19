import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { TextLink } from '@/components/TextLink'
import { Badge } from '@/components/ui/badge'
import { getFeaturedStory, storyPath } from '@/data/news'
import { cn } from '@/lib/utils'

export function NewsFeatured() {
  const story = getFeaturedStory()
  const href = storyPath(story.slug)
  const citationLead = story.imageFit === 'contain'

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <p className="text-eyebrow text-heritage-gold uppercase">
            {citationLead ? 'Latest honour' : 'Featured story'}
          </p>
        </Reveal>

        <Reveal className="mt-6" delay={0.04}>
          <article
            className={cn(
              'grid items-center gap-8 lg:grid-cols-12 lg:gap-12',
              citationLead && 'border border-heritage-gold/40 bg-soft-sage/35 p-5 md:p-8',
            )}
          >
            <div
              className={cn(
                citationLead
                  ? 'order-2 lg:order-1 lg:col-span-7'
                  : 'lg:order-2 lg:col-span-5',
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{story.category}</Badge>
              </div>
              <h2 className="font-heading mt-5 text-3xl text-foreground md:text-4xl">
                <Link
                  to={href}
                  className="transition-colors hover:text-forest-green"
                >
                  {story.title}
                </Link>
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                {story.summary}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                {story.dateLabel}
              </p>
              <p className="mt-6">
                <TextLink to={href}>Read more</TextLink>
              </p>
            </div>

            <Link
              to={href}
              className={cn(
                'group relative block overflow-hidden bg-soft-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold',
                citationLead
                  ? 'order-1 aspect-[3/4] lg:order-2 lg:col-span-5 lg:mx-auto lg:max-h-[28rem] lg:w-full'
                  : 'aspect-[16/10] lg:order-1 lg:col-span-7 lg:aspect-[5/4]',
              )}
            >
              <img
                src={story.featuredImage.src}
                alt={story.featuredImage.alt}
                className={
                  citationLead
                    ? 'size-full object-contain p-3'
                    : 'size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                }
              />
            </Link>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}
