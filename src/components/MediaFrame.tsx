import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

type MediaFrameProps = {
  src: string
  alt: string
  caption?: string
  credit?: string
  aspect?: 'video' | 'photo' | 'square' | 'wide'
  className?: string
  imgClassName?: string
} & Omit<ComponentProps<'figure'>, 'children'>

const aspectClass = {
  video: 'aspect-video',
  photo: 'aspect-[4/3]',
  square: 'aspect-square',
  wide: 'aspect-[21/9]',
} as const

/**
 * Photography-led figure with optional illustrative caption.
 * Keep `src` swappable for local assets later.
 */
export function MediaFrame({
  src,
  alt,
  caption,
  credit,
  aspect = 'photo',
  className,
  imgClassName,
  ...props
}: MediaFrameProps) {
  return (
    <figure className={cn('group', className)} {...props}>
      <div
        className={cn(
          'overflow-hidden rounded-lg bg-soft-sage',
          aspectClass[aspect],
        )}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            'size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
            imgClassName,
          )}
        />
      </div>
      {caption || credit ? (
        <figcaption className="mt-3 flex flex-col gap-1 text-body-sm text-muted-foreground">
          {caption ? <span>{caption}</span> : null}
          {credit ? (
            <span className="text-xs tracking-wide uppercase">{credit}</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
