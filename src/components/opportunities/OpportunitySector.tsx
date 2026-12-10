import type { ReactNode } from 'react'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { MediaAsset } from '@/data/content-types'
import { cn } from '@/lib/utils'

type OpportunitySectorProps = {
  id: string
  eyebrow: string
  title: string
  lead: ReactNode
  points: string[]
  note: string
  image: MediaAsset
  secondaryImage?: MediaAsset
  tone?: 'ivory' | 'sage' | 'forest'
  reverse?: boolean
}

const toneClass = {
  ivory: 'bg-background',
  sage: 'bg-soft-sage/45',
  forest: 'bg-forest-green text-warm-ivory',
} as const

export function OpportunitySector({
  id,
  eyebrow,
  title,
  lead,
  points,
  note,
  image,
  secondaryImage,
  tone = 'ivory',
  reverse = false,
}: OpportunitySectorProps) {
  const onDark = tone === 'forest'

  return (
    <section
      id={id}
      className={cn('scroll-mt-28 py-[var(--section-space)]', toneClass[tone])}
    >
      <Container width="wide">
        <div
          className={cn(
            'grid items-center gap-10 lg:grid-cols-12 lg:gap-14',
            reverse && 'lg:[&>*:first-child]:order-2',
          )}
        >
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={lead}
              tone={onDark ? 'on-dark' : 'default'}
            />
            <ul
              className={cn(
                'mt-8 space-y-3 border-l pl-5',
                onDark ? 'border-heritage-gold/50' : 'border-heritage-gold/60',
              )}
            >
              {points.map((point) => (
                <li
                  key={point}
                  className={cn(
                    'text-sm leading-relaxed md:text-[0.9375rem]',
                    onDark ? 'text-warm-ivory/80' : 'text-charcoal/80',
                  )}
                >
                  {point}
                </li>
              ))}
            </ul>
            <p
              className={cn(
                'mt-6 max-w-md text-sm leading-relaxed',
                onDark ? 'text-warm-ivory/55' : 'text-muted-foreground',
              )}
            >
              {note}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="grid gap-4">
              <figure className="group overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-soft-sage">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                {image.credit ? (
                  <figcaption
                    className={cn(
                      'mt-2 text-xs tracking-wide uppercase',
                      onDark ? 'text-warm-ivory/50' : 'text-muted-foreground',
                    )}
                  >
                    {image.credit}
                  </figcaption>
                ) : null}
              </figure>
              {secondaryImage ? (
                <figure className="group ml-auto w-full max-w-md overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-soft-sage">
                    <img
                      src={secondaryImage.src}
                      alt={secondaryImage.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  {secondaryImage.credit ? (
                    <figcaption
                      className={cn(
                        'mt-2 text-xs tracking-wide uppercase',
                        onDark ? 'text-warm-ivory/50' : 'text-muted-foreground',
                      )}
                    >
                      {secondaryImage.credit}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
