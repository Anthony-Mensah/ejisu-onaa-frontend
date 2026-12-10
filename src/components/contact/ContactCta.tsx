import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

export function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 18% 30%, rgb(209 173 105 / 0.24), transparent 45%), radial-gradient(ellipse at 88% 75%, rgb(247 245 239 / 0.08), transparent 40%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-page text-warm-ivory">
            A shared vision begins with a conversation.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/75">
            Learn more about the community and the themes where collaboration
            may be explored—then return here when you are ready to write.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="accent" size="lg" asChild>
              <Link to="/about">About Ejisu Onaa</Link>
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
