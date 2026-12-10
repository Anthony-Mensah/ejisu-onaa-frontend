import type { Transition, Variants } from 'motion/react'

/** Shared easing — calm, institutional, not playful. */
export const easeOutSoft: Transition['ease'] = [0.22, 1, 0.36, 1]

export const duration = {
  fast: 0.18,
  base: 0.28,
  slow: 0.45,
} as const

export const transitionBase: Transition = {
  duration: duration.base,
  ease: easeOutSoft,
}

export const transitionFast: Transition = {
  duration: duration.fast,
  ease: easeOutSoft,
}

export const transitionSlow: Transition = {
  duration: duration.slow,
  ease: easeOutSoft,
}

/**
 * Subtle lift for interactive cards/links.
 * Pair with `useReducedMotion()` and skip when reduced motion is preferred.
 */
export const interactiveLift = {
  whileHover: { y: -3 },
  whileTap: { y: 0 },
  transition: transitionFast,
} as const

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionBase,
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitionBase,
  },
}

export const staggerChildren: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

export const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionSlow,
  },
}

/** Returns zero-duration transitions when the user prefers reduced motion. */
export function motionSafeTransition(
  reduceMotion: boolean | null,
  transition: Transition = transitionBase,
): Transition {
  if (reduceMotion) {
    return { duration: 0 }
  }
  return transition
}
