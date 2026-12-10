import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { Container } from '@/components/Container'
import { HeroBackdrop } from '@/components/HeroBackdrop'
import type { MediaAsset } from '@/data/content-types'
import { heroItem, heroStagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  eyebrow?: string
  title: string
  description: ReactNode
  image: MediaAsset
  actions?: ReactNode
  /** Shorter editorial intro vs cinematic homepage hero. */
  size?: 'editorial' | 'compact'
  className?: string
}

/**
 * Photography-led page introduction with the shared homepage hero atmosphere
 * (Kente layers, forest overlays, bottom accent band).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  actions,
  size = 'editorial',
  className,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion()
  const minHeight =
    size === 'compact'
      ? 'min-h-[min(58svh,28rem)]'
      : 'min-h-[min(68svh,34rem)]'

  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-forest-green text-warm-ivory',
        minHeight,
        className,
      )}
    >
      <HeroBackdrop image={image} priority />

      <Container
        width="wide"
        className={cn(
          'relative flex flex-col justify-end',
          minHeight,
          'pb-12 pt-24 md:pb-16 md:pt-28',
        )}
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
          {eyebrow ? (
            <motion.p
              variants={reduceMotion ? undefined : heroItem}
              className="text-eyebrow text-heritage-gold uppercase"
            >
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            variants={reduceMotion ? undefined : heroItem}
            className="font-heading mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] tracking-[-0.02em] text-balance text-warm-ivory"
          >
            {title}
          </motion.h1>
          <motion.div
            variants={reduceMotion ? undefined : heroItem}
            className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-warm-ivory/80 md:text-lg"
          >
            {description}
          </motion.div>
          {actions ? (
            <motion.div
              variants={reduceMotion ? undefined : heroItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              {actions}
            </motion.div>
          ) : null}
          {image.credit ? (
            <motion.p
              variants={reduceMotion ? undefined : heroItem}
              className="mt-6 text-xs tracking-wide text-warm-ivory/45 uppercase"
            >
              {image.credit}
            </motion.p>
          ) : null}
        </motion.div>
      </Container>
    </section>
  )
}
