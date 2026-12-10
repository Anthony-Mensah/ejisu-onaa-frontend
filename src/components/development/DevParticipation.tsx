import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { media } from '@/data/media'

export function DevParticipation() {
  const image = media.communityMeeting.meetingOne

  return (
    <section className="relative isolate overflow-hidden bg-forest-green text-warm-ivory">
      <div className="grid lg:grid-cols-2">
        <Reveal className="relative min-h-[18rem] lg:min-h-[32rem]">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-0 bg-forest-green/25 lg:bg-transparent"
            aria-hidden
          />
        </Reveal>

        <Reveal
          className="flex items-center bg-forest-green px-6 py-14 sm:px-10 md:px-14 lg:py-[var(--section-space)]"
          delay={0.06}
        >
          <Container width="narrow" className="px-0">
            <p className="text-eyebrow text-heritage-gold uppercase">
              Community participation
            </p>
            <h2 className="font-heading text-section mt-4 max-w-xl text-warm-ivory">
              Development is a shared responsibility.
            </h2>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-warm-ivory/75">
              Lasting progress depends on more than capital or technical plans.
              Community voices, traditional leadership, local stakeholders and
              development partners each have a role in shaping conversations that
              remain rooted in place.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-warm-ivory/55">
              This section does not attribute quotations or positions to named
              individuals. Approved statements can be published when verified
              material is available.
            </p>
          </Container>
        </Reveal>
      </div>
    </section>
  )
}
