import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'

const partners = [
  'Responsible private-sector organisations',
  'Development institutions',
  'Technical experts',
  'Community organisations',
  'Other credible partners prepared for careful dialogue',
] as const

export function DevPartnerships() {
  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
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

            <div className="mt-9">
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">Start a Conversation</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <ul className="space-y-3">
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
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
