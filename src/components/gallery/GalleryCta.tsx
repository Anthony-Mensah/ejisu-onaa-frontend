import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

export function GalleryCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 15% 25%, rgb(209 173 105 / 0.24), transparent 45%), radial-gradient(ellipse at 90% 80%, rgb(247 245 239 / 0.08), transparent 40%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-page text-warm-ivory">
            Help grow an authentic visual record.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/75">
            Community members and partners are invited to share approved
            photography of Ejisu Onaa, or to discuss storytelling with the
            initiative. This page does not accept uploads directly.
          </p>
          <div className="mt-10">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
