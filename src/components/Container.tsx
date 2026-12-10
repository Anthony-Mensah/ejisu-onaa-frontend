import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

type ContainerWidth = 'default' | 'wide' | 'narrow'

const widthClass: Record<ContainerWidth, string> = {
  default: 'max-w-[var(--container-max)]',
  wide: 'max-w-[var(--container-wide)]',
  narrow: 'max-w-3xl',
}

type ContainerProps = ComponentProps<'div'> & {
  width?: ContainerWidth
}

/**
 * Horizontal page gutters and max-width constraint for editorial layouts.
 */
export function Container({
  className,
  width = 'default',
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-[var(--gutter)]',
        widthClass[width],
        className,
      )}
      {...props}
    />
  )
}
