import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import { media } from '@/data/media'

const ambitions = [
  'Responsible waste management and recycling',
  'Environmental care alongside development',
  'Sustainable community partnerships',
  'Long-term stewardship of place',
] as const

export function HomeSustainability() {
  const primary = media.farming.communityFarm
  const secondary = media.communityMeeting.meetingTwo

  return (
    <section className="bg-soft-sage/35 py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="A sustainable future"
              title="Building responsibly. Growing sustainably."
              description="Sustainable development sits alongside heritage and opportunity—guiding how the community approaches growth, environmental care and partnership."
            />

            <ul className="mt-8 space-y-3 border-l border-heritage-gold/50 pl-5">
              {ambitions.map((item) => (
                <li
                  key={item}
                  className="text-sm text-charcoal/80 md:text-[0.9375rem]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-md text-sm text-muted-foreground">
              Documented proposals and existing initiatives are presented on the
              Development page. Ambitions are not treated as completed programmes
              unless verified.
            </p>

            <p className="mt-8">
              <TextLink to="/development">
                Read about development &amp; sustainability
              </TextLink>
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-12 lg:gap-5">
            <Reveal className="sm:col-span-2 lg:col-span-12" delay={0.05}>
              <figure className="group overflow-hidden">
                <div className="aspect-[21/11] overflow-hidden bg-soft-sage">
                  <img
                    src={primary.src}
                    alt={primary.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </figure>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.12}>
              <figure className="group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-soft-sage">
                  <img
                    src={secondary.src}
                    alt={secondary.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
