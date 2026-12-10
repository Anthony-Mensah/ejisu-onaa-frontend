import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { images } from '@/data/images'

const priorities = [
  {
    title: 'Community Infrastructure',
    points: [
      'Better infrastructure and essential services.',
      'Improved spaces that support everyday community life.',
    ],
  },
  {
    title: 'Economic Opportunity',
    points: [
      'Encouraging responsible business activity.',
      'Supporting opportunities for local enterprise and employment.',
    ],
  },
  {
    title: 'Environmental Responsibility',
    points: [
      'Better approaches to waste management.',
      'Responsible resource use and environmental protection.',
    ],
  },
  {
    title: 'Community Wellbeing',
    points: [
      "Development that considers people's needs.",
      'Inclusive participation and opportunities for future generations.',
    ],
  },
] as const

export function DevPriorities() {
  const image = images.development.priorities
  const [featured, ...rest] = priorities

  return (
    <section className="bg-soft-sage/40 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Development priorities"
            title="Four directions for careful progress."
            description="These priorities describe themes for conversation and collaboration—not packaged investment products or approved programme deliverables."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure className="group overflow-hidden">
              <div className="aspect-[4/5] overflow-hidden bg-soft-sage sm:aspect-[5/6]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <figcaption className="mt-3 text-xs tracking-wide text-muted-foreground uppercase">
                {image.credit}
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-7">
            <Reveal delay={0.04}>
              <article className="border-t border-heritage-gold/70 pt-6">
                <p className="font-mono text-xs tracking-[0.18em] text-heritage-gold uppercase">
                  01
                </p>
                <h3 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
                  {featured.title}
                </h3>
                <ul className="mt-5 space-y-2 text-[1.0625rem] leading-relaxed text-muted-foreground">
                  {featured.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <RevealGroup className="grid gap-8 sm:grid-cols-3">
              {rest.map((item, index) => (
                <RevealItem key={item.title}>
                  <article className="h-full border-t border-forest-green/20 pt-5">
                    <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                      {String(index + 2).padStart(2, '0')}
                    </p>
                    <h3 className="font-heading mt-3 text-xl text-foreground">
                      {item.title}
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </section>
  )
}
