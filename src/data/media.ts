/**
 * Central catalogue of assets under `public/media/`.
 *
 * Paths are discovered from the repo — do not invent filenames.
 * Use `mediaUrl()` so spaces and special characters encode correctly.
 *
 * Bundled illustrative stock remains in `images.ts`. Prefer this module for
 * authentic / uploaded project media that a future CMS will manage.
 */

import type { MediaAsset } from '@/data/content-types'

/** Build a public URL from a path under `public/` (e.g. `media/foo/bar.jpg`). */
export function mediaUrl(publicRelativePath: string): string {
  const cleaned = publicRelativePath.replace(/^\/+/, '')
  return `/${cleaned.split('/').map(encodeURIComponent).join('/')}`
}

function image(
  pathUnderMedia: string,
  alt: string,
  options?: Partial<Pick<MediaAsset, 'credit' | 'illustrative'>>,
): MediaAsset {
  const path = `public/media/${pathUnderMedia}`
  return {
    src: mediaUrl(`media/${pathUnderMedia}`),
    alt,
    path,
    illustrative: options?.illustrative ?? false,
    credit: options?.credit,
    kind: 'image',
  }
}

function video(
  pathUnderMedia: string,
  alt: string,
  options?: Partial<Pick<MediaAsset, 'credit' | 'illustrative'>>,
): MediaAsset {
  const path = `public/media/${pathUnderMedia}`
  return {
    src: mediaUrl(`media/${pathUnderMedia}`),
    alt,
    path,
    illustrative: options?.illustrative ?? false,
    credit: options?.credit,
    kind: 'video',
  }
}

function document(
  pathUnderMedia: string,
  alt: string,
  options?: Partial<Pick<MediaAsset, 'credit' | 'illustrative'>>,
): MediaAsset {
  const path = `public/media/${pathUnderMedia}`
  return {
    src: mediaUrl(`media/${pathUnderMedia}`),
    alt,
    path,
    illustrative: options?.illustrative ?? false,
    credit: options?.credit,
    kind: 'document',
  }
}

/**
 * Uploaded / official media living in `public/media/`.
 */
export const media = {
  branding: {
    logo: image('branding/logo.jpeg', 'Ejisu Onaa Development Initiative official logo'),
    kenteTextile: image(
      'branding/kente-textile.jpg',
      'Illustrative Ghanaian ceremonial attire with Kente influence',
      { illustrative: true, credit: 'Illustrative cultural imagery' },
    ),
    kenteOne: image('kente-onejpg.jpg', 'Traditional Ghanaian Kente cloth'),
    kenteTwo: image('kente-two.webp', 'Traditional Ghanaian Kente cloth'),
  },
  rammedEarth: {
    houseOne: image(
      'rammed-earth/house-one.jfif',
      'Rammed-earth housing within the Ejisu Onaa community development',
    ),
    houseTwo: image(
      'rammed-earth/house-two.jfif',
      'Rammed-earth housing within the Ejisu Onaa community development',
    ),
  },
  farming: {
    communityFarm: image(
      'farming/community-farm.jpeg',
      'Mechanized farming activity in the Ejisu Onaa community',
    ),
  },
  solarMiniGrid: {
    /** Generic placeholder — replace with approved Ejisu Onaa solar photography. */
    solarPanels: image(
      'solar-mini-grid/solar-panels.jpg',
      'Illustrative solar panels standing in for the operational mini-grid',
      {
        illustrative: true,
        credit:
          'Illustrative placeholder · replace with approved solar mini-grid photography',
      },
    ),
  },
  expressRoad: {
    photos: {
      expressRoad: image(
        'express-road/photos/express road.jpeg',
        'Express road development in the Ejisu Onaa area',
      ),
      armedForces2: image(
        'express-road/photos/armed forces 2.jpeg',
        'Express road related gathering with armed forces presence',
      ),
      armedForcesNews: image(
        'express-road/photos/armed forces news.jpeg',
        'Express road related news photography',
      ),
      mahamaFlyer: image(
        'express-road/photos/mahama flyer.jpeg',
        'Express road related public information material',
      ),
    },
    videos: {
      firstExpressRoad: video(
        'express-road/videos/first express road.mp4',
        'Video of the express road development',
      ),
    },
  },
  wasteManagement: {
    video: video(
      'waste-management/video/waste-video-one.mp4',
      'Waste management and recycling video for Ejisu Onaa',
    ),
    document: document(
      'waste-management/doc/Onaa_Waste_to_Resource_Facility_KIG_2026_FINAL.docx',
      'Onaa Waste to Resource Facility documentation (KIG 2026)',
    ),
  },
  communityMeeting: {
    meetingOne: image(
      'community-meeting/meeting-one.jpeg',
      'Palace and Municipal Assembly community meeting',
    ),
    meetingTwo: image(
      'community-meeting/meeting-two.jpeg',
      'Palace and Municipal Assembly community meeting',
    ),
  },
  partnership: {
    chinesePartner: image(
      'partnership/chinese-partner.jpeg',
      'Partnership engagement with visiting partners',
    ),
  },
  citation: {
    mahama: image(
      'citation/mahama.jpeg',
      'Citation of honour presented to His Excellency John Dramani Mahama, President of the Republic of Ghana',
    ),
    agbodza: image(
      'citation/governs.jpeg',
      'Citation of honour presented to Hon. Governs Kwame Agbodza, Minister for Roads and Highways',
    ),
    agyapong: image(
      'citation/william.jpeg',
      'Citation of honour presented to Lieutenant General William Agyapong, Chief of the Defence Staff',
    ),
    twumasi: image(
      'citation/alex.jpeg',
      'Citation of honour presented to Lieutenant Colonel Alex Twumasi',
    ),
    anku: image(
      'citation/edem.jpeg',
      'Citation of honour presented to Lieutenant Colonel Edem Anku',
    ),
  },
  opportunities: {
    goldOre: image(
      'opportunities/gold-ore.jpg',
      'Raw gold ore and natural gold on laterite soil',
      {
        illustrative: true,
        credit: 'Illustrative mineral imagery · not a verified Ejisu Onaa deposit',
      },
    ),
    recyclables: image(
      'opportunities/recyclables.jpg',
      'Colour-coded waste and recycling collection bins',
      {
        illustrative: true,
        credit: 'Illustrative waste-management theme',
      },
    ),
  },
} as const

export type MediaCatalog = typeof media
