import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

export function OpportunitiesCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 80% 20%, rgb(209 173 105 / 0.28), transparent 45%), radial-gradient(ellipse at 10% 80%, rgb(247 245 239 / 0.08), transparent 40%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-page text-warm-ivory">
            Have a development opportunity in mind?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/75">
            We welcome conversations with investors, developers and organisations
            interested in exploring meaningful partnerships with Ejisu Onaa.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Make an Enquiry</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <Link to="/about">Learn About Ejisu Onaa</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
