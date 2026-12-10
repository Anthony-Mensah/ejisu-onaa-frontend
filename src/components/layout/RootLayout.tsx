import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { motionSafeTransition } from '@/lib/motion'

/** Scroll to top on route change; honour in-page hashes when present. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    // Wait for the new route outlet to mount before targeting the hash.
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
        return
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }, 50)

    return () => window.clearTimeout(timer)
  }, [pathname, hash, reduceMotion])

  return null
}

function AnimatedOutlet() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      key={location.pathname}
      className="flex flex-1 flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={motionSafeTransition(reduceMotion, {
        duration: 0.25,
        ease: [0.22, 1, 0.36, 1],
      })}
    >
      {outlet}
    </motion.div>
  )
}

/**
 * Global site chrome: sticky header, animated page outlet, institutional footer.
 */
export function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <ScrollToTop />
      <SiteHeader />
      <AnimatedOutlet />
      <SiteFooter />
    </div>
  )
}
