import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import { media } from '@/data/media'

export function HomeCommunity() {
  const image = media.communityMeeting.meetingOne

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our community"
              title="A place. A people. A shared vision."
              description={
                <>
                  Ejisu Onaa is a traditional community in the Ashanti Region of
                  Ghana. Guided by traditional leadership, it pursues
                  community-led development that honours heritage while opening
                  space for economic opportunity, sustainable progress and
                  careful collaboration.
                </>
              }
            />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Engagement with municipal authorities, partners and the wider
              public strengthens development that remains rooted in place and
              people.
            </p>
            <p className="mt-8">
              <TextLink to="/about">Discover Ejisu Onaa</TextLink>
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <figure className="group relative">
              <div className="aspect-[5/4] overflow-hidden bg-soft-sage md:aspect-[4/3]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
