import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import {
  fadeInUp,
  motionSafeTransition,
  staggerChildren,
  transitionBase,
} from '@/lib/motion'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'article'
}

/**
 * Scroll-triggered fade/up reveal. Disabled when reduced motion is preferred.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const reduceMotion = useReducedMotion()
  const Comp = motion[as]

  if (reduceMotion) {
    const Static = as
    return <Static className={className}>{children}</Static>
  }

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -8% 0px' }}
      variants={{
        hidden: fadeInUp.hidden,
        visible: {
          opacity: 1,
          y: 0,
          transition: motionSafeTransition(false, {
            ...transitionBase,
            delay,
          }),
        },
      }}
    >
      {children}
    </Comp>
  )
}

type RevealGroupProps = {
  children: ReactNode
  className?: string
}

/** Parent for staggered child reveals using `variants={fadeInUp}` on children. */
export function RevealGroup({ children, className }: RevealGroupProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -6% 0px' }}
      variants={staggerChildren}
    >
      {children}
    </motion.div>
  )
}

type RevealItemProps = {
  children: ReactNode
  className?: string
}

export function RevealItem({ children, className }: RevealItemProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>
  }

  return (
    <motion.div className={className} variants={fadeInUp}>
      {children}
    </motion.div>
  )
}
