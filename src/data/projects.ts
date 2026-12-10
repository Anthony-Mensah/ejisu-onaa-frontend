/**
 * Development projects — static content module.
 *
 * Confirmed distinctions only. Do not invent dates, budgets, partners or
 * measurements beyond the verified 200-acre rammed-earth community scale.
 *
 * Future CMS: replace `developmentProjects` with API results of the same shape.
 */

import type { DevelopmentProject } from '@/data/content-types'
import { media } from '@/data/media'

export type {
  DevelopmentProject,
  ProjectCategory,
  ProjectLayout,
  ProjectStatus,
} from '@/data/content-types'

export const projectStatuses = [
  'launched',
  'operational',
  'active',
  'government',
  'documented',
] as const

/** Display order for the Development page showcase. */
export const developmentPageOrder = [
  'solar-mini-grid',
  'express-road',
  'rammed-earth-community',
  'mechanized-farming',
  'waste-management-recycling',
] as const

/** Selected highlights for the homepage portfolio strip. */
export const homepageFeaturedProjectSlugs = [
  'rammed-earth-community',
  'solar-mini-grid',
  'mechanized-farming',
] as const

export const developmentProjects: DevelopmentProject[] = [
  {
    id: 'project-solar-mini-grid',
    title: 'Solar mini-grid',
    slug: 'solar-mini-grid',
    shortDescription:
      'An operational solar mini-grid supporting community energy needs in Ejisu Onaa.',
    fullDescription:
      'The solar mini-grid project is operational. It forms part of the community’s practical development work—bringing renewable energy infrastructure into everyday community life. Further technical detail will be published only when verified materials are approved.',
    category: 'Energy',
    status: 'operational',
    statusLabel: 'Operational',
    featuredImage: media.solarMiniGrid.solarPanels,
    images: [media.solarMiniGrid.solarPanels],
    locationUrl: 'https://maps.app.goo.gl/kVU19uHRFQ1FStex5',
    locationLabel: 'View Project Location',
    confirmedFacts: ['Operational'],
    highlights: [
      'Existing, operational community energy infrastructure.',
      'Supports the wider development vision for a more resilient local energy supply.',
      'Location shared for transparency—visit the map for the project site.',
    ],
    note: 'Photography shown may be a temporary illustrative stand-in until approved on-site images replace it. No capacity, beneficiary or funding figures are published here.',
    layout: 'split',
  },
  {
    id: 'project-express-road',
    title: 'Express road & commercial opportunity',
    slug: 'express-road',
    shortDescription:
      'A government infrastructure project whose improved connectivity may open commercial possibilities nearby.',
    fullDescription:
      'The express road is a government development project. It is not a road being constructed by the Ejisu Onaa Development Initiative. Improved road connectivity may create opportunities for businesses and commercial activity around the area—such as hospitality, fuel stations, roadside services, logistics and related enterprises. Specific land parcels, availability and investment terms are not listed here.',
    category: 'Infrastructure',
    status: 'government',
    statusLabel: 'Government development project',
    featuredImage: media.expressRoad.photos.expressRoad,
    images: [media.expressRoad.photos.expressRoad],
    video: media.expressRoad.videos.firstExpressRoad,
    confirmedFacts: ['Government development project'],
    highlights: [
      'Government infrastructure—not an initiative-built roadway.',
      'Photography and video document related activity around the express road.',
      'Better connectivity may support hospitality, fuel services, roadside trade and logistics conversations.',
    ],
    note: 'Completion status, route details, distances and construction timelines are not asserted here. No specific plots are offered for investment on this page.',
    layout: 'media-lead',
  },
  {
    id: 'project-rammed-earth',
    title: '200-acre rammed-earth community',
    slug: 'rammed-earth-community',
    shortDescription:
      'A formally launched rammed-earth community development spanning 200 acres.',
    fullDescription:
      'The 200-acre rammed-earth community has been formally launched. It is an important development and real-estate initiative for Ejisu Onaa—rooted in place-sensitive building and a long-term community vision. Launch photographs document the initiative as it stands; further programme detail will be published when verified.',
    category: 'Housing & Community',
    status: 'launched',
    statusLabel: 'Formally launched',
    featuredImage: media.rammedEarth.houseOne,
    images: [media.rammedEarth.houseOne, media.rammedEarth.houseTwo],
    confirmedFacts: ['Formally launched', '200 acres'],
    highlights: [
      'Confirmed scale: 200 acres.',
      'Formally launched as a community development and real-estate initiative.',
      'Rammed-earth construction reflects a place-conscious approach to building.',
    ],
    note: 'Unit counts, costs, completion dates, partners and plot pricing are not published here.',
    layout: 'gallery',
  },
  {
    id: 'project-mechanized-farming',
    title: 'Mechanized farming',
    slug: 'mechanized-farming',
    shortDescription:
      'An existing mechanized farming initiative supporting agricultural development in the community.',
    fullDescription:
      'Mechanized farming is an existing community development project in Ejisu Onaa. It supports agricultural activity and broader economic opportunity by bringing mechanical capacity into local farming practice. Specific crop lists, acreage totals, machinery inventories and yield figures are not published until verified.',
    category: 'Agriculture',
    status: 'active',
    statusLabel: 'Existing project',
    featuredImage: media.farming.communityFarm,
    images: [media.farming.communityFarm],
    confirmedFacts: ['Existing project'],
    highlights: [
      'An existing agricultural development initiative.',
      'Supports farming practice and economic opportunity in the community.',
      'Further operational detail will be added as approved materials become available.',
    ],
    layout: 'split-reverse',
  },
  {
    id: 'project-waste-management',
    title: 'Waste management & recycling',
    slug: 'waste-management-recycling',
    shortDescription:
      'A proposed waste-to-resource facility concept for Onaa and the wider Juaben Municipal area.',
    fullDescription:
      'A briefing prepared for the Chief of Onaa outlines a waste-to-resource facility concept—sometimes described as part of an Eco Renewal Initiative—aimed at turning municipal solid waste into recoverable materials, supporting cleaner local environments and creating community employment through a circular-economy approach. The concept is presented as a practical, phased plan and is described as separate from the Onaa residential development. It remains a proposal and investment briefing, not a record of a completed facility.',
    category: 'Waste & Environment',
    status: 'documented',
    statusLabel: 'Documented proposal',
    video: media.wasteManagement.video,
    document: media.wasteManagement.document,
    confirmedFacts: [
      'Documented in the supplied KIG briefing (2026)',
      'Framed as independent of the residential development',
    ],
    highlights: [
      'Objective: transform solid waste into recoverable resources rather than open dumping or burning.',
      'Proposed approach: intake and weighbridge, sorting, and multiple material recovery streams.',
      'Phased rollout is described in the briefing—from an initial launch phase toward a fuller material recovery facility over time.',
      'Intended community benefits described include local employment and reduced environmental harm from unmanaged waste.',
    ],
    note: 'Financial projections, named commercial offtakers, equipment suppliers and detailed job or revenue figures appear in the source briefing. They are estimates within a confidential investment presentation and are not restated here as public facts.',
    layout: 'document',
    reviewFlags: [
      'Source document is marked as presented in confidence to the Chief of Onaa.',
      'Contains investment amounts, revenue projections, payback estimates and named offtake parties.',
      'Stakeholder confirmation required before treating the full document as suitable for unrestricted public release.',
    ],
  },
]

export function getProjectBySlug(
  slug: string,
): DevelopmentProject | undefined {
  return developmentProjects.find((project) => project.slug === slug)
}

export function getProjectById(id: string): DevelopmentProject | undefined {
  return developmentProjects.find((project) => project.id === id)
}

export function getProjectsByCategory(
  category: DevelopmentProject['category'],
): DevelopmentProject[] {
  return developmentProjects.filter((project) => project.category === category)
}

/** Projects in Development page showcase order. */
export function getDevelopmentPageProjects(): DevelopmentProject[] {
  return developmentPageOrder
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is DevelopmentProject => Boolean(project))
}

/** Homepage featured project highlights — derived from the shared project catalogue. */
export function getHomepageFeaturedProjects(): DevelopmentProject[] {
  return homepageFeaturedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is DevelopmentProject => Boolean(project))
}

export function projectPath(slug: string): string {
  return `/development#${slug}`
}

export function getProjectsWithMedia(): DevelopmentProject[] {
  return developmentProjects.filter(
    (project) =>
      project.featuredImage ||
      (project.images && project.images.length > 0) ||
      project.video,
  )
}
