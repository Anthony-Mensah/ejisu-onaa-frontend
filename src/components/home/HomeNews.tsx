import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import { Badge } from '@/components/ui/badge'
import { getHomeNewsTeasers, storyPath, type NewsStory } from '@/data/news'
import { cn } from '@/lib/utils'

function formatConfirmedDate(story: NewsStory): string | null {
  if (story.publishedAt) {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(story.publishedAt))
  }
  return null
}

function StoryCard({
  story,
  featured = false,
}: {
  story: NewsStory
  featured?: boolean
}) {
  const href = storyPath(story.slug)
  const confirmedDate = formatConfirmedDate(story)

  return (
    <article
      className={cn(
        'group flex h-full flex-col',
        featured ? 'lg:grid lg:grid-cols-12 lg:gap-8' : '',
      )}
    >
      <Link
        to={href}
        className={cn(
          'relative block overflow-hidden bg-soft-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold',
          story.imageFit === 'contain'
            ? featured
              ? 'aspect-[3/4] lg:col-span-5 lg:aspect-[3/4]'
              : 'aspect-[3/4]'
            : featured
              ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[22rem]'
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
          'flex flex-1 flex-col pt-5',
          featured && 'lg:col-span-5 lg:justify-center lg:pt-0',
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{story.category}</Badge>
        </div>
        <h3
          className={cn(
            'font-heading mt-4 text-foreground',
            featured ? 'text-2xl md:text-3xl' : 'text-xl',
          )}
        >
          <Link to={href} className="transition-colors hover:text-forest-green">
            {story.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
          {story.summary}
        </p>
        {confirmedDate ? (
          <p className="mt-4 text-sm text-muted-foreground">{confirmedDate}</p>
        ) : null}
        <p className="mt-5">
          <TextLink to={href}>Read more</TextLink>
        </p>
      </div>
    </article>
  )
}

export function HomeNews() {
  const teasers = getHomeNewsTeasers(3)
  const [featured, ...rest] = teasers

  if (!featured) return null

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="News & events"
              title="The latest from Ejisu Onaa."
              description="Community engagements and development milestones—including the Palace and Municipal Assembly meeting and the formal launch of the 200-acre rammed-earth community."
            />
            <TextLink to="/news" className="shrink-0">
              View all updates
            </TextLink>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.05}>
          <StoryCard story={featured} featured />
        </Reveal>

        {rest.length > 0 ? (
          <RevealGroup className="mt-10 grid gap-8 md:grid-cols-2">
            {rest.map((story) => (
              <RevealItem key={story.id}>
                <StoryCard story={story} />
              </RevealItem>
            ))}
          </RevealGroup>
        ) : null}
      </Container>
    </section>
  )
}
