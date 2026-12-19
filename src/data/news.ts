/**
 * News & Events content module.
 *
 * Real articles only. Types align with `NewsArticle` so a future CMS/API can
 * replace this array without rewriting presentation components.
 */

import type { ContentSection, NewsArticle } from '@/data/content-types'
import { media } from '@/data/media'

export type { ContentSection, NewsArticle } from '@/data/content-types'

export const newsCategories = [
  'All',
  'Community Updates',
  'Development',
  'Announcements',
  'Partnerships',
  'Events',
] as const

export type NewsCategory = (typeof newsCategories)[number]
export type NewsStoryCategory = Exclude<NewsCategory, 'All'>

/** Site news entry — NewsArticle with constrained category union. */
export type NewsStory = Omit<NewsArticle, 'category'> & {
  category: NewsStoryCategory
}

/**
 * Confirmed public updates.
 * Mechanized farming has no verified recent milestone for a separate article.
 */
export const newsStories: NewsStory[] = [
  {
    id: 'story-rammed-earth-launch',
    slug: 'rammed-earth-community-launch',
    category: 'Development',
    title: 'Ejisu Onaa Formally Launches 200-Acre Rammed-Earth Community',
    summary:
      'The Ejisu Onaa Development Initiative has formally launched a 200-acre rammed-earth community—an important milestone for place-sensitive housing and long-term community development.',
    content: [
      {
        body: 'The Ejisu Onaa Development Initiative has formally launched a rammed-earth community development covering 200 acres. The launch marks a significant step in the community’s development vision, pairing housing ambition with a construction approach rooted in place.',
      },
      {
        heading: 'A community-scale milestone',
        body: 'At 200 acres, the project is framed as an important development and real-estate initiative for Ejisu Onaa. Rammed-earth building methods underscore a care for material character and lasting settlement form, aligning physical development with the initiative’s broader heritage-conscious outlook.',
      },
      {
        heading: 'What we are publishing now',
        body: 'Photographs from the launch document the project as it stands. Further detail—including programme phasing, partnership announcements and construction updates—will be published only when verified information is approved for public release.',
      },
      {
        heading: 'Information still to be confirmed',
        body: 'A precise launch date, names of dignitaries or attendees, project partners, financial commitments, unit counts, beneficiary figures, construction timelines and land or investment terms are not stated here. Stakeholders are invited to supply verified details for later updates.',
      },
    ] satisfies ContentSection[],
    dateLabel: '',
    featuredImage: media.rammedEarth.houseOne,
    images: [media.rammedEarth.houseOne, media.rammedEarth.houseTwo],
    relatedProjectId: 'project-rammed-earth',
    illustrative: false,
  },
  {
    id: 'story-palace-assembly-engagement',
    slug: 'palace-municipal-assembly-engagement',
    category: 'Community Updates',
    title:
      'Ejisu Onaa Palace Engages Municipal Assembly on Community Development',
    summary:
      'The Ejisu Onaa Palace and the Municipal Assembly have engaged on matters of community development. Photographs document the meeting; detailed outcomes will be published when verified.',
    content: [
      {
        body: 'Representatives associated with the Ejisu Onaa Palace and the Municipal Assembly have come together for engagement on community development. The gathering forms part of ongoing dialogue between traditional authority and municipal governance in support of responsible local progress.',
      },
      {
        heading: 'Documented engagement',
        body: 'Photographs from the meeting record the engagement. They confirm that the Palace and Municipal Assembly have met in the context of community development conversations. This article does not attribute statements, decisions or commitments to any individual.',
      },
      {
        heading: 'Information still to be confirmed',
        body: 'No meeting notes or verified briefings were available when this page was prepared. The meeting date, attendee names and titles, agenda, agreements and any outcomes therefore remain unpublished. Once approved notes or statements are supplied, this article can be updated with confirmed detail.',
      },
    ] satisfies ContentSection[],
    dateLabel: '',
    featuredImage: media.communityMeeting.meetingOne,
    images: [
      media.communityMeeting.meetingOne,
      media.communityMeeting.meetingTwo,
    ],
    illustrative: false,
  },
  {
    id: 'story-citations-of-honour',
    slug: 'citations-of-honour-accra-kumasi-expressway',
    category: 'Events',
    title:
      'Ejisu Onaa Traditional Area Presents Citations of Honour',
    summary:
      'On 14 September 2026 at Kwaso, the Divisional Chief of the Ejisu-Onaa Traditional Area presented citations of honour connected with the Accra–Kumasi Expressway.',
    content: [
      {
        body: 'The Divisional Chief of the Ejisu-Onaa Traditional Area, together with elders and citizens, presented citations of honour on Monday, 14 September 2026, at Kwaso, Ejisu, Ashanti Region. The citations recognise leadership and service connected with the Accra–Kumasi Expressway.',
      },
      {
        heading: 'Those honoured',
        body: 'The citations were presented to His Excellency John Dramani Mahama, President of the Republic of Ghana; Hon. Governs Kwame Agbodza, Minister for Roads and Highways; Lieutenant General William Agyapong, Chief of the Defence Staff; Lieutenant Colonel Alex Twumasi; and Lieutenant Colonel Edem Anku.',
      },
      {
        heading: 'The citation documents',
        body: 'Each citation records the honour in the name of the Divisional Chief of the Ejisu-Onaa Traditional Area. The documents are published here as presented. This update does not add statements, decisions or project claims beyond what those citations record.',
      },
    ] satisfies ContentSection[],
    dateLabel: '14 September 2026',
    publishedAt: '2026-09-14',
    featuredImage: media.citation.mahama,
    images: [
      media.citation.mahama,
      media.citation.agbodza,
      media.citation.agyapong,
      media.citation.twumasi,
      media.citation.anku,
    ],
    relatedProjectId: 'project-express-road',
    featured: true,
    illustrative: false,
    imageFit: 'contain',
    galleryStyle: 'carousel',
  },
]

export function getFeaturedStory(): NewsStory {
  return newsStories.find((story) => story.featured) ?? newsStories[0]
}

export function getListingStories(): NewsStory[] {
  return newsStories.filter((story) => !story.featured)
}

export function getAllStories(): NewsStory[] {
  return newsStories
}

export function getStoryBySlug(slug: string): NewsStory | undefined {
  return newsStories.find((story) => story.slug === slug)
}

export function getStoriesByRelatedProject(projectId: string): NewsStory[] {
  return newsStories.filter((story) => story.relatedProjectId === projectId)
}

/** Categories that currently have at least one published story. */
export function getActiveNewsCategories(): NewsCategory[] {
  const used = new Set(newsStories.map((story) => story.category))
  return [
    'All',
    ...newsCategories.filter(
      (category): category is NewsStoryCategory =>
        category !== 'All' && used.has(category),
    ),
  ]
}

/** Homepage teaser set — featured first, then remaining stories. */
export function getHomeNewsTeasers(limit = 3): NewsStory[] {
  const featured = getFeaturedStory()
  const rest = newsStories.filter((story) => story.id !== featured.id)
  return [featured, ...rest].slice(0, limit)
}

export function filterStoriesByCategory(
  stories: NewsStory[],
  category: NewsCategory,
): NewsStory[] {
  if (category === 'All') return stories
  return stories.filter((story) => story.category === category)
}

export function storyPath(slug: string): string {
  return `/news/${slug}`
}
