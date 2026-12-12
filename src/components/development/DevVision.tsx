import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

export function DevVision() {
  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-6">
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
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.06}>
            <p className="text-body text-measure border-l-2 border-heritage-gold pl-5 text-muted-foreground">
              This page highlights real initiatives in Ejisu Onaa—from
              operational energy infrastructure and agricultural work to a
              formally launched community development—alongside government
              infrastructure context and carefully framed sustainability
              proposals. Claims stay within what has been verified.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
