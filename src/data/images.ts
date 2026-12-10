/**
 * Bundled illustrative image map for layout and atmosphere.
 *
 * These stock photographs do not depict verified Ejisu Onaa locations, people,
 * projects or events unless explicitly replaced. Uploaded / authentic media
 * under `public/media/` lives in `media.ts` and project/news/gallery modules.
 *
 * Keep this file as the import surface for page atmosphere imagery so
 * components stay decoupled from physical asset paths.
 */

import aboutCraft from '@/assets/images/about/craft-detail.jpg'
import aboutHeritage from '@/assets/images/about/heritage-craft.jpg'
import aboutLandscape from '@/assets/images/about/landscape-wide.jpg'
import heroLandscape from '@/assets/images/hero/ashanti-landscape.jpg'
import communityArchitecture from '@/assets/images/community/architecture.jpg'
import communityCountryside from '@/assets/images/community/countryside.jpg'
import communityPath from '@/assets/images/community/rural-path.jpg'
import opportunityEarthHousing from '@/assets/images/opportunities/earth-housing.jpg'
import opportunityHousing from '@/assets/images/opportunities/housing.jpg'
import opportunityIndustrial from '@/assets/images/opportunities/industrial.jpg'
import opportunityMinerals from '@/assets/images/opportunities/minerals.jpg'
import opportunityGeology from '@/assets/images/opportunities/geology.jpg'
import opportunityRecycling from '@/assets/images/opportunities/recycling.jpg'
import opportunitySkyline from '@/assets/images/opportunities/skyline.jpg'
import eventEngagement from '@/assets/images/events/engagement.jpg'
import eventForum from '@/assets/images/events/forum.jpg'
import eventPartnership from '@/assets/images/events/partnership.jpg'
import sustainabilityForest from '@/assets/images/sustainability/forest-canopy.jpg'
import sustainabilityHills from '@/assets/images/sustainability/green-hills.jpg'

import type { MediaAsset } from '@/data/content-types'

/** Site atmosphere image — compatible with MediaAsset for CMS swap-in. */
export type SiteImage = MediaAsset & {
  kind?: 'image'
  credit: string
}

export const images = {
  hero: {
    landscape: {
      src: heroLandscape,
      alt: 'Illustrative West African landscape under soft evening light',
      path: 'images/hero/ashanti-landscape.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
  },
  about: {
    hero: {
      src: aboutLandscape,
      alt: 'Illustrative open countryside under soft daylight',
      path: 'images/about/landscape-wide.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
    identity: {
      src: communityCountryside,
      alt: 'Illustrative aerial view of a rural townscape in Ghana',
      path: 'images/community/countryside.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved community photography',
    },
    heritage: {
      src: aboutHeritage,
      alt: 'Illustrative Ghanaian cultural attire and community celebration',
      path: 'images/about/heritage-craft.jpg',
      illustrative: true,
      credit: '',
    },
    heritageDetail: {
      src: aboutCraft,
      alt: 'Illustrative Ghanaian cultural attire detail',
      path: 'images/about/craft-detail.jpg',
      illustrative: true,
      credit: '',
    },
    lookingAhead: {
      src: communityPath,
      alt: 'Illustrative open rural landscape suggesting future possibility',
      path: 'images/community/rural-path.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
  },
  community: {
    introduction: {
      src: communityCountryside,
      alt: 'Illustrative aerial view of a rural townscape in Ghana',
      path: 'images/community/countryside.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved community photography',
    },
    path: {
      src: communityPath,
      alt: 'Illustrative open rural landscape',
      path: 'images/community/rural-path.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
    architecture: {
      src: communityArchitecture,
      alt: 'Illustrative earthen architecture detail',
      path: 'images/community/architecture.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
  },
  opportunities: {
    hero: {
      src: opportunitySkyline,
      alt: 'Illustrative contemporary development skyline',
      path: 'images/opportunities/skyline.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not an Ejisu Onaa project skyline',
    },
    realEstate: {
      src: opportunityHousing,
      alt: 'Illustrative contemporary housing exterior',
      path: 'images/opportunities/housing.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not an Ejisu Onaa project',
    },
    earthHousing: {
      src: opportunityEarthHousing,
      alt: 'Illustrative earth-toned sustainable residential architecture',
      path: 'images/opportunities/earth-housing.jpg',
      illustrative: true,
      credit: 'Illustrative stock · concept reference only',
    },
    mining: {
      src: opportunityMinerals,
      alt: 'Illustrative mineral exploration equipment',
      path: 'images/opportunities/minerals.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not a verified mineral site',
    },
    geology: {
      src: opportunityGeology,
      alt: 'Illustrative geological field assessment setting',
      path: 'images/opportunities/geology.jpg',
      illustrative: true,
      credit: 'Illustrative stock · assessment theme only',
    },
    commercial: {
      src: opportunityIndustrial,
      alt: 'Illustrative industrial construction scene',
      path: 'images/opportunities/industrial.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not an Ejisu Onaa facility',
    },
    recycling: {
      src: opportunityRecycling,
      alt: 'Illustrative recycling and materials sorting',
      path: 'images/opportunities/recycling.jpg',
      illustrative: true,
      credit: 'Illustrative stock · ambition theme only',
    },
  },
  sustainability: {
    hills: {
      src: sustainabilityHills,
      alt: 'Illustrative green hills and open landscape',
      path: 'images/sustainability/green-hills.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
    forest: {
      src: sustainabilityForest,
      alt: 'Illustrative forest canopy and mist',
      path: 'images/sustainability/forest-canopy.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
  },
  events: {
    featured: {
      src: eventForum,
      alt: 'Illustrative collaborative working session',
      path: 'images/events/forum.jpg',
      illustrative: true,
      credit: 'Illustrative prototype content',
    },
    forum: {
      src: eventEngagement,
      alt: 'Illustrative business discussion around a table',
      path: 'images/events/engagement.jpg',
      illustrative: true,
      credit: 'Illustrative prototype content',
    },
    partnership: {
      src: eventPartnership,
      alt: 'Illustrative bright meeting space',
      path: 'images/events/partnership.jpg',
      illustrative: true,
      credit: 'Illustrative prototype content',
    },
  },
  news: {
    hero: {
      src: eventForum,
      alt: 'Illustrative collaborative setting suggesting public updates and dialogue',
      path: 'images/events/forum.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
  },
  gallery: {
    hero: {
      src: aboutLandscape,
      alt: 'Illustrative open landscape inviting a closer look at place',
      path: 'images/about/landscape-wide.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
  },
  contact: {
    hero: {
      src: eventPartnership,
      alt: 'Illustrative calm meeting space suggesting open conversation',
      path: 'images/events/partnership.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
  },
  /**
   * Leadership portrait intentionally omitted until an approved photograph is supplied.
   * Do not invent or generate an image of the chief.
   */
  leadership: {
    portraitPending: true as const,
    placeholderNote:
      'Approved photograph of traditional leadership to be supplied. Do not invent or generate a likeness.',
    messagePending:
      'Approved message, name and title from traditional leadership to be supplied. Do not invent quotations or attributions.',
  },
  development: {
    vision: {
      src: communityArchitecture,
      alt: 'Illustrative built-form detail suggesting lasting craft',
      path: 'images/community/architecture.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
    hero: {
      src: sustainabilityHills,
      alt: 'Illustrative green hills suggesting long-term stewardship of place',
      path: 'images/sustainability/green-hills.jpg',
      illustrative: true,
      credit: 'Illustrative stock · replace with approved Ejisu Onaa photography',
    },
    sharedVision: {
      src: communityCountryside,
      alt: 'Illustrative aerial view of a rural Ghanaian townscape',
      path: 'images/community/countryside.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not a verified Ejisu Onaa project view',
    },
    priorities: {
      src: communityPath,
      alt: 'Illustrative rural landscape suggesting room for careful progress',
      path: 'images/community/rural-path.jpg',
      illustrative: true,
      credit: 'Illustrative stock',
    },
    environment: {
      src: sustainabilityForest,
      alt: 'Illustrative forest canopy conveying environmental care',
      path: 'images/sustainability/forest-canopy.jpg',
      illustrative: true,
      credit: 'Illustrative stock · ambition theme only',
    },
    recyclingTheme: {
      src: opportunityRecycling,
      alt: 'Illustrative recycling and materials sorting theme',
      path: 'images/opportunities/recycling.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not an operational Ejisu Onaa facility',
    },
    participation: {
      src: eventEngagement,
      alt: 'Illustrative collaborative discussion among stakeholders',
      path: 'images/events/engagement.jpg',
      illustrative: true,
      credit: 'Illustrative stock · not an Ejisu Onaa meeting record',
    },
    partnerships: {
      src: eventForum,
      alt: 'Illustrative collaborative working session',
      path: 'images/events/forum.jpg',
      illustrative: true,
      credit: 'Illustrative stock · no current partners are claimed',
    },
  },
} as const

export type ImageKey = keyof typeof images
