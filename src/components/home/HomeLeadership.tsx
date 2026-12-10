import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import { images } from '@/data/images'

export function HomeLeadership() {
  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div
              className="flex aspect-[4/5] flex-col justify-between border border-border/70 bg-soft-sage p-6 md:p-8"
              role="img"
              aria-label={images.leadership.placeholderNote}
            >
              <p className="text-eyebrow text-forest-green uppercase">
                Portrait reserved
              </p>
              <div>
                <p className="font-heading text-2xl text-forest-green md:text-3xl">
                  Traditional leadership
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {images.leadership.placeholderNote}
                </p>
              </div>
              <p className="text-xs tracking-wide text-muted-foreground uppercase">
                Approved photograph pending
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Leadership & vision"
              title="A vision guided by heritage."
              description={
                <>
                  Traditional leadership provides dignity, continuity and
                  stewardship for the Ejisu Onaa Development Initiative. This
                  section is reserved for an approved photograph and an approved
                  message from traditional leadership.
                </>
              }
            />
            <p className="text-body mt-6 max-w-xl text-muted-foreground">
              Until that material is supplied, we do not invent quotations,
              likenesses or attributed statements. The initiative remains
              grounded in respect for place, people and institutional process.
            </p>
            <p className="mt-8">
              <TextLink to="/about">Learn more about Ejisu Onaa</TextLink>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
