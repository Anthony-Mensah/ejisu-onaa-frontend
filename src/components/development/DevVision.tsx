import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { images } from '@/data/images'

export function DevVision() {
  const image = images.development.sharedVision

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our development vision"
              title="A shared vision for a better tomorrow."
              description={
                <>
                  Meaningful progress begins with creating opportunities,
                  improving community wellbeing and encouraging development that
                  respects place, people and the long view.
                </>
              }
            />
            <p className="text-body mt-6 text-measure text-muted-foreground">
              This page highlights real initiatives in Ejisu Onaa—from
              operational energy infrastructure and agricultural work to a
              formally launched community development—alongside government
              infrastructure context and carefully framed sustainability
              proposals. Claims stay within what has been verified.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <figure className="group">
              <div className="aspect-[5/4] overflow-hidden bg-soft-sage md:aspect-[16/11]">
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
        </div>
      </Container>
    </section>
  )
}
