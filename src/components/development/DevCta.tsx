import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

export function DevCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 18% 25%, rgb(209 173 105 / 0.24), transparent 46%), radial-gradient(ellipse at 90% 75%, rgb(247 245 239 / 0.07), transparent 42%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-page text-warm-ivory">
            Let&apos;s build a future worth passing on.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/75">
            Explore where investment themes may contribute—or get in touch to
            discuss development and sustainability conversations with the
            initiative.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="accent" size="lg" asChild>
              <Link to="/opportunities">Explore Investment Opportunities</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
