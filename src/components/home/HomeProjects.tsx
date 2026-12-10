import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { ProjectStatusBadge } from '@/components/development/ProjectStatusBadge'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import {
  getHomepageFeaturedProjects,
  projectPath,
  type DevelopmentProject,
} from '@/data/projects'
import { cn } from '@/lib/utils'

function ProjectHighlight({
  project,
  variant,
}: {
  project: DevelopmentProject
  variant: 'lead' | 'stack' | 'wide'
}) {
  const image = project.featuredImage
  const href = projectPath(project.slug)

  return (
    <article
      className={cn(
        'group flex h-full flex-col',
        variant === 'lead' && 'lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center',
        variant === 'wide' && 'md:grid md:grid-cols-12 md:gap-10 md:items-center',
      )}
    >
      <Link
        to={href}
        className={cn(
          'relative block overflow-hidden bg-soft-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold',
          variant === 'lead' &&
            'aspect-[16/11] lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]',
          variant === 'stack' && 'aspect-[4/3]',
          variant === 'wide' &&
            'aspect-[16/10] md:col-span-6 md:aspect-[5/4]',
        )}
      >
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex size-full items-center justify-center px-6 text-center text-sm text-muted-foreground">
            Project photography to be supplied
          </div>
        )}
      </Link>

      <div
        className={cn(
          'flex flex-1 flex-col pt-5',
          variant === 'lead' && 'lg:col-span-5 lg:pt-0',
          variant === 'wide' && 'md:col-span-6 md:pt-0',
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <ProjectStatusBadge
            status={project.status}
            label={project.statusLabel}
          />
          <span className="text-[0.6875rem] font-medium tracking-[0.08em] text-muted-foreground uppercase">
            {project.category}
          </span>
        </div>
        <h3
          className={cn(
            'font-heading mt-4 text-foreground',
            variant === 'lead' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
          )}
        >
          <Link to={href} className="transition-colors hover:text-forest-green">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
          {project.shortDescription}
        </p>
        {image?.illustrative ? (
          <p className="mt-3 text-xs tracking-wide text-muted-foreground uppercase">
            {image.credit ?? 'Illustrative media · replace with approved photography'}
          </p>
        ) : null}
        <p className="mt-5">
          <TextLink to={href}>View project</TextLink>
        </p>
      </div>
    </article>
  )
}

export function HomeProjects() {
  const projects = getHomepageFeaturedProjects()
  const [lead, secondary, tertiary] = projects

  if (!lead) return null

  return (
    <section className="bg-soft-sage/40 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What is already happening"
              title="Selected community projects."
              description="Operational energy, a formally launched 200-acre community development, and existing agricultural work—highlights from a broader portfolio."
            />
            <TextLink to="/development" className="shrink-0">
              Explore all development
            </TextLink>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.04}>
          <ProjectHighlight project={lead} variant="lead" />
        </Reveal>

        {secondary || tertiary ? (
          <RevealGroup className="mt-12 grid gap-10 lg:grid-cols-2">
            {secondary ? (
              <RevealItem>
                <ProjectHighlight project={secondary} variant="stack" />
              </RevealItem>
            ) : null}
            {tertiary ? (
              <RevealItem>
                <ProjectHighlight project={tertiary} variant="stack" />
              </RevealItem>
            ) : null}
          </RevealGroup>
        ) : null}
      </Container>
    </section>
  )
}
