import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { interactiveLift, motionSafeTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'

type OpportunityCardProps = {
  title: string
  summary: string
  sector: string
  href?: string
  imageSrc?: string
  imageAlt?: string
  className?: string
  /** Marks sample content as illustrative in the UI. */
  illustrative?: boolean
}

/**
 * Sector opportunity teaser — uses shadcn Card; adds site-specific structure.
 */
export function OpportunityCard({
  title,
  summary,
  sector,
  href,
  imageSrc,
  imageAlt,
  className,
  illustrative = false,
}: OpportunityCardProps) {
  const reduceMotion = useReducedMotion()
  const motionProps = reduceMotion
    ? {}
    : {
        ...interactiveLift,
        transition: motionSafeTransition(reduceMotion),
      }

  const body = (
    <>
      {imageSrc ? (
        <div className="aspect-[16/10] overflow-hidden bg-soft-sage">
          <img
            src={imageSrc}
            alt={imageAlt ?? ''}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
          />
        </div>
      ) : null}
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{sector}</Badge>
          {illustrative ? (
            <Badge variant="outline">Illustrative</Badge>
          ) : null}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-body-sm leading-relaxed">
          {summary}
        </CardDescription>
      </CardHeader>
      {href ? (
        <CardFooter className="border-0 bg-transparent">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-green">
            Explore theme
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
          </span>
        </CardFooter>
      ) : null}
    </>
  )

  const cardClassName = cn(
    'h-full shadow-soft hover:shadow-elevated',
    href && 'cursor-pointer',
    className,
  )

  if (href) {
    return (
      <motion.div {...motionProps} className="h-full">
        <Link to={href} className="block h-full rounded-lg focus-visible:outline-none">
          <Card className={cardClassName}>{body}</Card>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div {...motionProps} className="h-full">
      <Card className={cardClassName}>{body}</Card>
    </motion.div>
  )
}
