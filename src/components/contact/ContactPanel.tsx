import { ContactAside } from '@/components/contact/ContactAside'
import { ContactForm } from '@/components/contact/ContactForm'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'

export function ContactPanel() {
  return (
    <section className="bg-soft-sage/35 py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="rounded-lg bg-background p-6 shadow-none ring-1 ring-border/60 sm:p-8 lg:col-span-7 lg:p-10">
            <ContactForm />
          </Reveal>
          <div className="lg:col-span-5 lg:pt-2">
            <ContactAside />
          </div>
        </div>
      </Container>
    </section>
  )
}
