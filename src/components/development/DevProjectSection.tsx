import { ExternalLink } from 'lucide-react'

import { Container } from '@/components/Container'
import { DocxViewer } from '@/components/development/DocxViewer'
import { ProjectStatusBadge } from '@/components/development/ProjectStatusBadge'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import type { DevelopmentProject, MediaAsset } from '@/data/content-types'
import { cn } from '@/lib/utils'

type DevProjectSectionProps = {
  project: DevelopmentProject
  tone?: 'ivory' | 'sage' | 'forest'
  index: number
}

const toneClass = {
  ivory: 'bg-background',
  sage: 'bg-soft-sage/45',
  forest: 'bg-forest-green text-warm-ivory',
} as const

function MediaCredit({
  asset,
  onDark,
}: {
  asset?: MediaAsset
  onDark?: boolean
}) {
  if (!asset?.credit && !asset?.illustrative) return null
  return (
    <p
      className={cn(
        'mt-3 text-xs tracking-wide uppercase',
        onDark ? 'text-warm-ivory/50' : 'text-muted-foreground',
      )}
    >
      {asset.credit ??
        (asset.illustrative
          ? 'Illustrative media · replace with approved photography'
          : 'Project photography')}
    </p>
  )
}

function Highlights({
  items,
  onDark,
}: {
  items?: string[]
  onDark?: boolean
}) {
  if (!items?.length) return null
  return (
    <ul
      className={cn(
        'mt-8 space-y-3 border-l border-heritage-gold/55 pl-5',
        onDark && 'border-heritage-gold/40',
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'text-sm leading-relaxed md:text-[0.9375rem]',
            onDark ? 'text-warm-ivory/80' : 'text-charcoal/80',
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function LocationLink({
  href,
  label,
  onDark,
}: {
  href: string
  label: string
  onDark?: boolean
}) {
  return (
    <Button
      variant={onDark ? 'accent' : 'default'}
      size="lg"
      className="mt-8"
      asChild
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <ExternalLink data-icon="inline-end" />
      </a>
    </Button>
  )
}

function ProjectHeader({
  project,
  onDark,
  index,
}: {
  project: DevelopmentProject
  onDark?: boolean
  index: number
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <p
          className={cn(
            'font-mono text-xs tracking-[0.18em] uppercase',
            onDark ? 'text-heritage-gold' : 'text-heritage-gold',
          )}
        >
          {String(index + 1).padStart(2, '0')}
        </p>
        <ProjectStatusBadge
          status={project.status}
          label={project.statusLabel}
          onDark={onDark}
        />
        <span
          className={cn(
            'text-[0.6875rem] font-medium tracking-[0.08em] uppercase',
            onDark ? 'text-warm-ivory/55' : 'text-muted-foreground',
          )}
        >
          {project.category}
        </span>
      </div>
      <h2
        className={cn(
          'font-heading mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-balance',
          onDark ? 'text-warm-ivory' : 'text-foreground',
        )}
      >
        {project.title}
      </h2>
      <p
        className={cn(
          'mt-5 max-w-xl text-[1.0625rem] leading-relaxed',
          onDark ? 'text-warm-ivory/80' : 'text-muted-foreground',
        )}
      >
        {project.fullDescription}
      </p>
    </div>
  )
}

export function DevProjectSection({
  project,
  tone = 'ivory',
  index,
}: DevProjectSectionProps) {
  const onDark = tone === 'forest'
  const layout = project.layout ?? 'split'
  const primary = project.featuredImage ?? project.images?.[0]
  const gallery = project.images ?? (primary ? [primary] : [])

  return (
    <section
      id={project.slug}
      className={cn(
        'scroll-mt-28 py-[var(--section-space)]',
        toneClass[tone],
      )}
    >
      <Container width="wide">
        {layout === 'media-lead' ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="space-y-4">
                {project.video ? (
                  <div className="overflow-hidden bg-charcoal/10 aspect-video">
                    <video
                      className="size-full object-cover"
                      controls
                      playsInline
                      preload="metadata"
                      poster={primary?.src}
                    >
                      <source src={project.video.src} type="video/mp4" />
                    </video>
                  </div>
                ) : null}
                {primary ? (
                  <figure>
                    <div className="aspect-[16/10] overflow-hidden bg-soft-sage">
                      <img
                        src={primary.src}
                        alt={primary.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <MediaCredit asset={primary} onDark={onDark} />
                  </figure>
                ) : null}
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.05}>
              <ProjectHeader project={project} onDark={onDark} index={index} />
              <Highlights items={project.highlights} onDark={onDark} />
              {project.note ? (
                <p
                  className={cn(
                    'mt-6 text-sm leading-relaxed',
                    onDark ? 'text-warm-ivory/60' : 'text-muted-foreground',
                  )}
                >
                  {project.note}
                </p>
              ) : null}
              {project.locationUrl ? (
                <LocationLink
                  href={project.locationUrl}
                  label={project.locationLabel ?? 'View Project Location'}
                  onDark={onDark}
                />
              ) : null}
            </Reveal>
          </div>
        ) : null}

        {layout === 'gallery' ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <ProjectHeader project={project} onDark={onDark} index={index} />
              <Highlights items={project.highlights} onDark={onDark} />
              {project.note ? (
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {project.note}
                </p>
              ) : null}
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.05}>
              <div className="grid gap-4 sm:grid-cols-2">
                {gallery.map((image, i) => (
                  <figure
                    key={image.path}
                    className={cn(i === 0 && 'sm:col-span-2')}
                  >
                    <div
                      className={cn(
                        'overflow-hidden bg-soft-sage',
                        i === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]',
                      )}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </div>
              <MediaCredit asset={gallery[0]} />
            </Reveal>
          </div>
        ) : null}

        {layout === 'document' ? (
          <div className="space-y-12">
            {project.document ? (
              <Reveal>
                <div id="waste-facility-briefing" className="scroll-mt-28">
                  <DocxViewer
                    src={project.document.src}
                    title={project.document.alt}
                    prominent
                    eyebrow="Read this briefing"
                    description="The full Waste to Resource Facility briefing is published here. Open it in a larger view before reading the project summary below."
                  />
                </div>
              </Reveal>
            ) : null}

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-6">
                <ProjectHeader project={project} onDark={onDark} index={index} />
                <Highlights items={project.highlights} onDark={onDark} />
                {project.note ? (
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                    {project.note}
                  </p>
                ) : null}
              </Reveal>
              <Reveal className="lg:col-span-6" delay={0.05}>
                {project.video ? (
                  <div className="flex justify-center bg-charcoal">
                    <video
                      className="h-auto max-h-[min(80vh,42rem)] w-auto max-w-full object-contain"
                      controls
                      playsInline
                      preload="metadata"
                    >
                      <source src={project.video.src} type="video/mp4" />
                    </video>
                  </div>
                ) : primary ? (
                  <figure>
                    <div className="aspect-[16/11] overflow-hidden bg-soft-sage">
                      <img
                        src={primary.src}
                        alt={primary.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <MediaCredit asset={primary} />
                  </figure>
                ) : null}
              </Reveal>
            </div>
          </div>
        ) : null}

        {layout === 'split' || layout === 'split-reverse' ? (
          <div
            className={cn(
              'grid items-center gap-10 lg:grid-cols-12 lg:gap-14',
              layout === 'split-reverse' && 'lg:[&>*:first-child]:order-2',
            )}
          >
            <Reveal className="lg:col-span-5">
              <ProjectHeader project={project} onDark={onDark} index={index} />
              <Highlights items={project.highlights} onDark={onDark} />
              {project.note ? (
                <p
                  className={cn(
                    'mt-6 text-sm leading-relaxed',
                    onDark ? 'text-warm-ivory/60' : 'text-muted-foreground',
                  )}
                >
                  {project.note}
                </p>
              ) : null}
              {project.locationUrl ? (
                <LocationLink
                  href={project.locationUrl}
                  label={project.locationLabel ?? 'View Project Location'}
                  onDark={onDark}
                />
              ) : null}
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.05}>
              {primary ? (
                <figure>
                  <div className="aspect-[5/4] overflow-hidden bg-soft-sage md:aspect-[16/11]">
                    <img
                      src={primary.src}
                      alt={primary.alt}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                  <MediaCredit asset={primary} />
                </figure>
              ) : (
                <div className="flex aspect-[16/11] items-center justify-center bg-soft-sage px-6 text-center text-sm text-muted-foreground">
                  Project photography to be supplied
                </div>
              )}
            </Reveal>
          </div>
        ) : null}
      </Container>
    </section>
  )
}
