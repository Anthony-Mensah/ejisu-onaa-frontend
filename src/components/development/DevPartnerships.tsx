import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'
import { media } from '@/data/media'

const partners = [
  'Responsible private-sector organisations',
  'Development institutions',
  'Technical experts',
  'Community organisations',
  'Other credible partners prepared for careful dialogue',
] as const

export function DevPartnerships() {
  const image = media.partnership.chinesePartner

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <figure className="group">
              <div className="aspect-[5/4] overflow-hidden bg-soft-sage">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </figure>
          </Reveal>

          <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={0.06}>
            <SectionHeading
              eyebrow="Partnerships"
              title="Better outcomes through meaningful partnerships."
              description={
                <>
                  Complex development ambitions benefit from collaboration that
                  brings capability, care and credibility—without confusing
                  invitation with an existing partnership roster.
                </>
              }
            />

            <ul className="mt-8 space-y-3">
              {partners.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-border/70 pb-3 text-[1.0625rem] leading-snug text-foreground last:border-b-0"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-heritage-gold"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground text-measure">
              No organisation is presented here as a current partner. Serious
              conversations begin with an enquiry through authorised channels.
            </p>

            <div className="mt-9">
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">Start a Conversation</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
