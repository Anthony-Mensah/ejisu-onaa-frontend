import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

const steps = [
  {
    title: 'Explore an area of interest',
    description:
      'Review the opportunity themes on this page and identify where your organisation may contribute.',
  },
  {
    title: 'Submit an enquiry',
    description:
      'Share a clear introduction through the contact pathway so the initiative can understand your interest.',
  },
  {
    title: 'Engage authorised representatives',
    description:
      'Dialogue proceeds through the initiative’s authorised representatives and traditional leadership channels.',
  },
  {
    title: 'Discuss verification and next steps',
    description:
      'Any progress depends on verification, feasibility review and applicable regulatory processes—not on enquiry alone.',
  },
] as const

export function OpportunitiesEngage() {
  return (
    <section className="bg-soft-sage/40 py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="How to engage"
            title="A clear path for serious conversation."
            description="Submitting an enquiry does not constitute an investment agreement, land allocation or regulatory approval."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <RevealItem key={step.title}>
              <div className="h-full border-t border-forest-green/20 pt-6">
                <p className="font-mono text-xs tracking-[0.18em] text-heritage-gold uppercase">
                  Step {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-heading mt-4 text-xl text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
