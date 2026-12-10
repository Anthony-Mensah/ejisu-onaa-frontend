/**
 * Central brand assets and identity configuration.
 * Keep logo/media paths here so a future CMS can swap values in one place.
 */

import { media } from '@/data/media'

export const brand = {
  logo: {
    src: media.branding.logo.src,
    path: media.branding.logo.path,
    alt: media.branding.logo.alt,
    /** Natural asset is landscape (~3:2); keep object-contain sizing. */
    aspect: 'landscape' as const,
  },
  kente: {
    /** Primary textile — genuine Kente cloth for hero atmosphere. */
    src: media.branding.kenteTwo.src,
    path: media.branding.kenteTwo.path,
    alt: media.branding.kenteTwo.alt,
    credit: 'Traditional Kente textile imagery',
    illustrative: false as const,
    /** Alternate Kente still. */
    alternate: {
      src: media.branding.kenteOne.src,
      path: media.branding.kenteOne.path,
      alt: media.branding.kenteOne.alt,
    },
    /** Secondary cultural photograph (ceremonial attire). */
    ceremonial: {
      src: media.branding.kenteTextile.src,
      path: media.branding.kenteTextile.path,
      alt: media.branding.kenteTextile.alt,
    },
  },
  fonts: {
    heading: 'Plus Jakarta Sans',
    body: 'Inter',
  },
} as const

export type BrandConfig = typeof brand
