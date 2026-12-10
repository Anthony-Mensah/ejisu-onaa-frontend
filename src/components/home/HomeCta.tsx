import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { KenteAccent } from '@/components/KenteAccent'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

export function HomeCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <KenteAccent className="absolute inset-x-0 top-0" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 15% 20%, rgb(209 173 105 / 0.28), transparent 45%), radial-gradient(ellipse at 90% 80%, rgb(247 245 239 / 0.08), transparent 40%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 h-1 w-20 bg-kente-band" aria-hidden />
          <p className="text-eyebrow text-heritage-gold uppercase">
            Partnership
          </p>
          <h2 className="font-heading text-page mt-5 text-warm-ivory">
            Be part of the next chapter.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/75">
            Ejisu Onaa welcomes credible conversations with investors,
            developers, institutions and partners interested in responsible
            development. Explore projects underway, review investment themes, or
            contact the initiative directly.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Start a Conversation</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <Link to="/development">Explore Projects</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <Link to="/opportunities">Investment Opportunities</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
