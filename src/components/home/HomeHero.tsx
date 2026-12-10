import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/Container'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import { Button } from '@/components/ui/button'
import { media } from '@/data/media'
import { heroItem, heroStagger } from '@/lib/motion'

export function HomeHero() {
  const reduceMotion = useReducedMotion()
  /** Authentic community development photography under the shared Kente atmosphere. */
  const image = media.rammedEarth.houseOne

  return (
    <section className="relative isolate min-h-[min(92svh,52rem)] overflow-hidden bg-forest-green text-warm-ivory">
      <HeroBackdrop image={image} priority />

      <Container
        width="wide"
        className="relative flex min-h-[min(92svh,52rem)] flex-col justify-end pb-16 pt-28 md:pb-24 md:pt-36"
      >
        <motion.div
          className="max-w-3xl"
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          variants={reduceMotion ? undefined : heroStagger}
        >
          <motion.div
            variants={reduceMotion ? undefined : heroItem}
            className="mb-5 h-1 w-24 bg-kente-band"
            aria-hidden
          />
          <motion.p
            variants={reduceMotion ? undefined : heroItem}
            className="text-eyebrow text-heritage-gold uppercase"
          >
            Heritage. Opportunity. Progress.
          </motion.p>
          <motion.h1
            variants={reduceMotion ? undefined : heroItem}
            className="font-heading mt-5 text-[clamp(2.6rem,6.5vw,4.75rem)] leading-[1.05] tracking-[-0.03em] text-balance text-warm-ivory"
          >
            Building a future rooted in heritage.
          </motion.h1>
          <motion.p
            variants={reduceMotion ? undefined : heroItem}
            className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-warm-ivory/80 md:text-lg"
          >
            Ejisu Onaa is a community with a vision for meaningful development,
            responsible investment and lasting partnerships.
          </motion.p>
          <motion.div
            variants={reduceMotion ? undefined : heroItem}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button variant="accent" size="lg" asChild>
              <Link to="/opportunities">Explore Opportunities</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/35 bg-transparent text-warm-ivory hover:border-warm-ivory/55 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <Link to="/about">Discover Our Story</Link>
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
