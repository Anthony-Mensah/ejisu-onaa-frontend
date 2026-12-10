import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { Button } from '@/components/ui/button'

const destinations = [
  {
    title: 'Investment Opportunities',
    description: 'Real estate, minerals, enterprise and recycling themes.',
    path: '/opportunities',
  },
  {
    title: 'Development & Sustainability',
    description: 'Rammed-earth housing, the express road, farming and more.',
    path: '/development',
  },
  {
    title: 'News & Events',
    description: 'Updates on community engagements and project milestones.',
    path: '/news',
  },
  {
    title: 'Gallery',
    description: 'Photographs and video from across the community.',
    path: '/gallery',
  },
] as const

export function AboutCta() {
  return (
    <section className="relative overflow-hidden bg-forest-green py-[var(--section-space)] text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 12% 30%, rgb(209 173 105 / 0.26), transparent 45%), radial-gradient(ellipse at 88% 70%, rgb(247 245 239 / 0.07), transparent 40%)',
        }}
        aria-hidden
      />
      <Container width="wide" className="relative">
        <Reveal className="max-w-2xl">
          <p className="text-eyebrow text-heritage-gold uppercase">
            Explore further
          </p>
          <h2 className="font-heading text-section mt-4 text-warm-ivory">
            Be part of the Ejisu Onaa story.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-px overflow-hidden border border-warm-ivory/15 bg-warm-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((item) => (
            <RevealItem key={item.title} className="bg-forest-green">
              <Link
                to={item.path}
                className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors duration-200 hover:bg-warm-ivory/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-heritage-gold md:p-7"
              >
                <ArrowUpRight
                  className="size-5 self-end text-heritage-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
                <div>
                  <h3 className="font-heading text-xl text-warm-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-ivory/65">
                    {item.description}
                  </p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10 flex justify-center" delay={0.06}>
          <Button variant="accent" size="lg" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
