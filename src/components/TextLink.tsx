import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type TextLinkProps =
  | ({
      to: string
      href?: never
    } & Omit<ComponentProps<typeof Link>, 'to' | 'className'> & {
        className?: string
      })
  | ({
      href: string
      to?: never
    } & Omit<ComponentProps<'a'>, 'href' | 'className'> & {
        className?: string
      })

/**
 * Inline / textual link with restrained gold underline on interaction.
 */
export function TextLink({ className, ...props }: TextLinkProps) {
  const classes = cn(
    'font-medium text-forest-green underline decoration-heritage-gold/0 decoration-from-font underline-offset-[0.28em] transition-[color,text-decoration-color] duration-200 hover:decoration-heritage-gold focus-visible:decoration-heritage-gold',
    className,
  )

  if ('to' in props && props.to) {
    const { to, ...rest } = props
    return <Link to={to} className={classes} {...rest} />
  }

  const { href, ...rest } = props
  return <a href={href} className={classes} {...rest} />
}
