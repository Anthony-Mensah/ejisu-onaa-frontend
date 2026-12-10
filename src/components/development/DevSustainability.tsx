import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { images } from '@/data/images'

const themes = [
  'Responsible environmental management',
  'Solid and liquid waste management',
  'Recycling and resource recovery',
  'Sustainable construction approaches',
  'Respect for the natural environment',
] as const

export function DevSustainability() {
  const primary = images.development.environment
  const secondary = images.development.recyclingTheme

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Sustainability"
              title="Growth with responsibility."
              description={
                <>
                  Environmental care belongs inside the development conversation.
                  The initiative is interested in approaches that protect place
                  while exploring practical solutions for waste, resources and
                  lasting stewardship.
                </>
              }
            />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground text-measure">
              No operational facilities, recycling plants or completed
              environmental programmes are claimed here unless verified
              information is published.
            </p>

            <ol className="mt-10 space-y-4 border-l border-heritage-gold/50 pl-5">
              {themes.map((theme, index) => (
                <li key={theme} className="relative">
                  <span className="font-mono text-[0.65rem] tracking-[0.16em] text-heritage-gold uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-1 text-[1.0625rem] leading-snug text-foreground">
                    {theme}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
            <Reveal className="sm:col-span-12" delay={0.04}>
              <figure className="group overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-soft-sage">
                  <img
                    src={primary.src}
                    alt={primary.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">
                  {primary.credit}
                </figcaption>
              </figure>
            </Reveal>
            <Reveal className="sm:col-span-8 sm:col-start-5" delay={0.1}>
              <figure className="group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-card">
                  <img
                    src={secondary.src}
                    alt={secondary.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">
                  {secondary.credit}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
