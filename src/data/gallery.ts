/**
 * Gallery — authentic community and project media archive.
 *
 * Future CMS: replace `galleryItems` with API results of the same shape.
 */

import type { GalleryMediaItem, MediaAsset } from '@/data/content-types'
import { media } from '@/data/media'

export type { GalleryMediaItem, GalleryMediaType } from '@/data/content-types'

export const galleryCategories = [
  'All',
  'Community and Leadership',
  'Development Projects',
  'Infrastructure',
  'Housing and Real Estate',
  'Agriculture',
] as const

export type GalleryCategory = (typeof galleryCategories)[number]
export type GalleryItemCategory = Exclude<GalleryCategory, 'All'>

export type GalleryAspect = 'wide' | 'tall' | 'square' | 'portrait'

export type GalleryItem = Omit<GalleryMediaItem, 'category' | 'aspect'> & {
  category: GalleryItemCategory
  image: MediaAsset
  aspect: GalleryAspect
}

/**
 * Authentic media only.
 * Solar mini-grid photo is an illustrative placeholder — omitted until authentic project photography is supplied.
 * Waste document pages / thematic stock are not used as gallery photographs.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-rammed-earth-1',
    title: 'Rammed-earth housing',
    caption:
      'Housing within the formally launched 200-acre rammed-earth community in Ejisu Onaa.',
    category: 'Housing and Real Estate',
    mediaType: 'image',
    image: media.rammedEarth.houseOne,
    illustrative: false,
    aspect: 'wide',
    featured: true,
  },
  {
    id: 'gallery-rammed-earth-2',
    title: 'Rammed-earth community',
    caption:
      'Further view of rammed-earth housing from the 200-acre community development.',
    category: 'Housing and Real Estate',
    mediaType: 'image',
    image: media.rammedEarth.houseTwo,
    illustrative: false,
    aspect: 'square',
  },
  {
    id: 'gallery-meeting-1',
    title: 'Palace and Municipal Assembly engagement',
    caption:
      'Photograph from the engagement between the Ejisu Onaa Palace and the Municipal Assembly on community development.',
    category: 'Community and Leadership',
    mediaType: 'image',
    image: media.communityMeeting.meetingOne,
    illustrative: false,
    aspect: 'wide',
  },
  {
    id: 'gallery-meeting-2',
    title: 'Community engagement meeting',
    caption:
      'Further documentation from the Palace and Municipal Assembly community development engagement.',
    category: 'Community and Leadership',
    mediaType: 'image',
    image: media.communityMeeting.meetingTwo,
    illustrative: false,
    aspect: 'tall',
  },
  {
    id: 'gallery-partnership-1',
    title: 'Partnership engagement',
    caption:
      'Photograph from a partnership engagement involving visiting partners.',
    category: 'Community and Leadership',
    mediaType: 'image',
    image: media.partnership.chinesePartner,
    illustrative: false,
    aspect: 'square',
  },
  {
    id: 'gallery-express-road-1',
    title: 'Express road',
    caption:
      'Photograph related to the government express road project near Ejisu Onaa. Not presented as evidence that the road is complete or operational.',
    category: 'Infrastructure',
    mediaType: 'image',
    image: media.expressRoad.photos.expressRoad,
    illustrative: false,
    aspect: 'wide',
  },
  {
    id: 'gallery-express-road-2',
    title: 'Express road related gathering',
    caption:
      'Photograph associated with express road related activity in the area.',
    category: 'Infrastructure',
    mediaType: 'image',
    image: media.expressRoad.photos.armedForces2,
    illustrative: false,
    aspect: 'square',
  },
  {
    id: 'gallery-express-road-3',
    title: 'Express road news photography',
    caption:
      'News photography related to the government express road development.',
    category: 'Infrastructure',
    mediaType: 'image',
    image: media.expressRoad.photos.armedForcesNews,
    illustrative: false,
    aspect: 'portrait',
  },
  {
    id: 'gallery-express-road-4',
    title: 'Express road public information',
    caption:
      'Public information material related to the express road development.',
    category: 'Infrastructure',
    mediaType: 'image',
    image: media.expressRoad.photos.mahamaFlyer,
    illustrative: false,
    aspect: 'tall',
  },
  {
    id: 'gallery-express-road-video',
    title: 'Express road video',
    caption:
      'Video related to the government express road project. Playback is available on request—this does not assert that the road is complete or operational.',
    category: 'Infrastructure',
    mediaType: 'video',
    image: media.expressRoad.photos.expressRoad,
    poster: media.expressRoad.photos.expressRoad,
    video: media.expressRoad.videos.firstExpressRoad,
    illustrative: false,
    aspect: 'wide',
  },
  {
    id: 'gallery-farming-1',
    title: 'Mechanized farming',
    caption:
      'Photograph of existing mechanized farming activity in the Ejisu Onaa community.',
    category: 'Agriculture',
    mediaType: 'image',
    image: media.farming.communityFarm,
    illustrative: false,
    aspect: 'wide',
  },
]

export function getFeaturedGalleryItem(): GalleryItem {
  return galleryItems.find((item) => item.featured) ?? galleryItems[0]
}

export function getGalleryCollection(): GalleryItem[] {
  return galleryItems.filter((item) => !item.featured)
}

export function getAllGalleryItems(): GalleryItem[] {
  return galleryItems
}

export function getImageGalleryItems(): GalleryItem[] {
  return galleryItems.filter((item) => item.mediaType === 'image')
}

export function getGalleryItemById(id: string): GalleryItem | undefined {
  return galleryItems.find((item) => item.id === id)
}

/** Categories that currently contain at least one item. */
export function getActiveGalleryCategories(): GalleryCategory[] {
  const used = new Set(galleryItems.map((item) => item.category))
  return [
    'All',
    ...galleryCategories.filter(
      (category): category is GalleryItemCategory =>
        category !== 'All' && used.has(category),
    ),
  ]
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'All') return items
  return items.filter((item) => item.category === category)
}
