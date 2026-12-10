import { Handshake, Leaf, ShieldCheck, Users } from 'lucide-react'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

const principles = [
  {
    title: 'Responsible Development',
    description:
      'Pursue opportunity with care for land, people and long-term community value.',
    icon: ShieldCheck,
  },
  {
    title: 'Community Participation',
    description:
      'Keep dialogue rooted in local stewardship and shared understanding.',
    icon: Users,
  },
  {
    title: 'Sustainable Growth',
    description:
      'Favour approaches that can endure environmentally, socially and economically.',
    icon: Leaf,
  },
  {
    title: 'Meaningful Partnerships',
    description:
      'Work with credible collaborators who share our respect for people and place.',
    icon: Handshake,
  },
] as const

export function AboutPrinciples() {
  return (
    <section className="bg-soft-sage/45 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="Guiding principles"
            description="Four commitments that shape how Ejisu Onaa approaches development and partnership."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <RevealItem key={item.title}>
              <div className="border-t border-heritage-gold/60 pt-6">
                <item.icon
                  className="size-5 text-forest-green"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <p className="mt-5 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-heading mt-3 text-xl text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
