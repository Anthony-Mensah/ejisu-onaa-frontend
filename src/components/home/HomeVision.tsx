import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { KenteAccent } from '@/components/KenteAccent'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { media } from '@/data/media'

export function HomeVision() {
  const image = media.rammedEarth.houseTwo

  return (
    <section className="relative bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <KenteAccent className="absolute inset-x-0 top-0" />
      <Container width="wide">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-0">
          <Reveal className="flex flex-col justify-center lg:col-span-6 lg:pr-14 xl:pr-20">
            <div className="mb-4 h-1 w-16 bg-kente-band" aria-hidden />
            <p className="text-eyebrow text-heritage-gold uppercase">Our vision</p>
            <h2 className="font-heading text-section mt-4 max-w-xl text-warm-ivory">
              Development that creates lasting value.
            </h2>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-warm-ivory/75">
              The initiative advances community-led progress that respects
              heritage and traditional leadership, strengthens economic
              opportunity, and pursues sustainable development—with room for
              credible investors, businesses, institutions and development
              partners to engage carefully.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-warm-ivory/60">
              What is already underway on the ground informs the invitation.
              Further detail is published as verified information becomes
              available.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button variant="accent" size="lg" asChild>
                <Link to="/development">Explore development</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
                asChild
              >
                <Link to="/opportunities">Investment themes</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <figure className="group relative h-full min-h-[22rem] overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                className="absolute inset-0 ring-1 ring-inset ring-heritage-gold/25"
                aria-hidden
              />
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
