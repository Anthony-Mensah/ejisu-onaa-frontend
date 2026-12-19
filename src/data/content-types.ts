/**
 * Shared content contracts for the public site.
 *
 * These shapes mirror what a future CMS/API can return. Static modules under
 * `src/data/` implement them today; presentation components should import data,
 * not hardcode content objects.
 */

/** Image, video or document reference usable from Vite bundles or `public/`. */
export type MediaAsset = {
  src: string
  alt: string
  /** Repo-relative or public path for editors / CMS mapping. */
  path: string
  /** False only when the asset is approved authentic Ejisu Onaa media. */
  illustrative: boolean
  credit?: string
  kind?: 'image' | 'video' | 'document'
}

export type ContentSection = {
  heading?: string
  body: string
}

export type ProjectCategory =
  | 'Housing & Community'
  | 'Energy'
  | 'Agriculture'
  | 'Infrastructure'
  | 'Waste & Environment'
  | 'Governance & Engagement'

export type ProjectStatus =
  | 'launched'
  | 'operational'
  | 'active'
  | 'government'
  | 'documented'

/** Editorial layout hint for the Development page showcase. */
export type ProjectLayout =
  | 'split'
  | 'split-reverse'
  | 'media-lead'
  | 'gallery'
  | 'document'

export type DevelopmentProject = {
  id: string
  title: string
  slug: string
  shortDescription: string
  fullDescription: string
  category: ProjectCategory
  status: ProjectStatus
  /** Human-readable status for UI (not invented programme language). */
  statusLabel: string
  featuredImage?: MediaAsset
  images?: MediaAsset[]
  video?: MediaAsset
  /** Optional map / external location URL when verified. */
  locationUrl?: string
  locationLabel?: string
  /** ISO date when a verified publication/launch date exists. */
  publishedAt?: string
  relatedNewsIds?: string[]
  document?: MediaAsset
  /** Confirmed facts only; keep sparse. */
  confirmedFacts?: string[]
  /** Supporting bullets drawn from verified / carefully framed copy. */
  highlights?: string[]
  /** Caveat shown near commercial or proposal language. */
  note?: string
  layout?: ProjectLayout
  /**
   * Stakeholder review flags — content that should not be treated as
   * settled public fact until confirmed.
   */
  reviewFlags?: string[]
}

export type NewsArticle = {
  id: string
  title: string
  slug: string
  category: string
  summary: string
  /** Plain body or ordered sections — CMS can supply either. */
  content?: string | ContentSection[]
  featuredImage: MediaAsset
  images?: MediaAsset[]
  /** Display label (may be a placeholder until a verified date exists). */
  dateLabel: string
  /** ISO date when verified. */
  publishedAt?: string
  relatedProjectId?: string
  video?: MediaAsset
  featured?: boolean
  illustrative: boolean
  /** How story photographs should be fitted in cards and the article. */
  imageFit?: 'cover' | 'contain'
  /** Presentation for the article image set. */
  galleryStyle?: 'grid' | 'carousel'
}

export type GalleryMediaType = 'image' | 'video'

export type GalleryMediaItem = {
  id: string
  title: string
  caption: string
  category: string
  mediaType: GalleryMediaType
  /** Still for image items, or poster frame for video items. */
  image: MediaAsset
  /** Required when mediaType is video. */
  video?: MediaAsset
  /** Optional explicit poster; defaults to `image` for video tiles. */
  poster?: MediaAsset
  credit?: string
  illustrative: boolean
  aspect?: 'wide' | 'tall' | 'square' | 'portrait'
  featured?: boolean
}
