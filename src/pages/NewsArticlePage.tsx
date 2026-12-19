import { Link, Navigate, useParams } from 'react-router-dom'

import { Container } from '@/components/Container'
import { NewsCitationCarousel } from '@/components/news/NewsCitationCarousel'
import { Reveal } from '@/components/Reveal'
import { TextLink } from '@/components/TextLink'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { ContentSection } from '@/data/content-types'
import { getProjectById } from '@/data/projects'
import { getStoryBySlug, storyPath } from '@/data/news'

function ArticleBody({ content }: { content: string | ContentSection[] }) {
  if (typeof content === 'string') {
    return (
      <p className="text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg">
        {content}
      </p>
    )
  }

  return (
    <div className="space-y-8">
      {content.map((section, index) => (
        <section key={`${section.heading ?? 'section'}-${index}`}>
          {section.heading ? (
            <h2 className="font-heading text-2xl text-foreground md:text-3xl">
              {section.heading}
            </h2>
          ) : null}
          <p
            className={
              section.heading
                ? 'mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg'
                : 'text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg'
            }
          >
            {section.body}
          </p>
        </section>
      ))}
    </div>
  )
}

export function NewsArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const story = slug ? getStoryBySlug(slug) : undefined

  if (!story) {
    return <Navigate to="/news" replace />
  }

  const relatedProject = story.relatedProjectId
    ? getProjectById(story.relatedProjectId)
    : undefined
  const gallery = story.images?.length
    ? story.images
    : [story.featuredImage]

  return (
    <main>
      <article>
        <header className="bg-background pt-28 pb-10 md:pt-32 md:pb-14">
          <Container width="narrow">
            <Reveal>
              <p className="text-sm">
                <TextLink to="/news">← All updates</TextLink>
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{story.category}</Badge>
                {story.illustrative ? (
                  <Badge variant="outline">Illustrative</Badge>
                ) : null}
              </div>
              <h1 className="font-heading mt-5 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.02em] text-balance text-foreground">
                {story.title}
              </h1>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
                {story.summary}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                {story.dateLabel}
              </p>
            </Reveal>
          </Container>
        </header>

        <Reveal className="bg-background pb-10 md:pb-14">
          <Container width={story.galleryStyle === 'carousel' ? 'narrow' : 'wide'}>
            {story.galleryStyle === 'carousel' ? (
              <NewsCitationCarousel
                images={gallery}
                label={`${story.title} citations`}
              />
            ) : (
              <figure>
                <div className="aspect-[16/10] overflow-hidden bg-soft-sage md:aspect-[21/9]">
                  <img
                    src={story.featuredImage.src}
                    alt={story.featuredImage.alt}
                    className="size-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </figure>
            )}
          </Container>
        </Reveal>

        <section className="bg-background pb-[var(--section-space)]">
          <Container width="narrow">
            <Reveal>
              {story.content ? <ArticleBody content={story.content} /> : null}

              {relatedProject ? (
                <aside className="mt-12 border-t border-border/70 pt-8">
                  <p className="text-eyebrow text-heritage-gold uppercase">
                    Related project
                  </p>
                  <p className="font-heading mt-3 text-xl text-foreground md:text-2xl">
                    {relatedProject.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {relatedProject.shortDescription}
                  </p>
                  <div className="mt-6">
                    <Button variant="outline" asChild>
                      <Link to={`/development#${relatedProject.slug}`}>
                        View on Development page
                      </Link>
                    </Button>
                  </div>
                </aside>
              ) : null}
            </Reveal>
          </Container>
        </section>

        {gallery.length > 1 && story.galleryStyle !== 'carousel' ? (
          <section className="bg-soft-sage/35 py-[var(--section-space)]">
            <Container width="wide">
              <Reveal>
                <p className="text-eyebrow text-heritage-gold uppercase">
                  Photography
                </p>
                <h2 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
                  From this update
                </h2>
              </Reveal>
              <Reveal className="mt-8 grid gap-4 sm:grid-cols-2" delay={0.04}>
                {gallery.map((image) => (
                  <figure key={image.path} className="overflow-hidden bg-background">
                    <div className="aspect-[4/3]">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </Reveal>
            </Container>
          </section>
        ) : null}

        <section className="bg-background py-12 md:py-16">
          <Container width="narrow">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <TextLink to="/news">Back to News & Events</TextLink>
              <TextLink to={storyPath(story.slug)} className="sr-only">
                {story.title}
              </TextLink>
              <Button variant="default" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </Reveal>
          </Container>
        </section>
      </article>
    </main>
  )
}
