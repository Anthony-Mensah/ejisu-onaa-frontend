import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

export function ContactIntro() {
  return (
    <section className="bg-background pb-4 pt-[var(--section-space)] md:pb-6">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="We'd be glad to hear from you."
            description={
              <>
                The initiative welcomes genuine enquiries, partnership
                discussions and expressions of interest relating to Ejisu
                Onaa&apos;s development vision—from investors, developers,
                institutions, businesses, community members and other interested
                individuals.
              </>
            }
          />
        </Reveal>
      </Container>
    </section>
  )
}
