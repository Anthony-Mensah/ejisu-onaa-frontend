/**
 * Illustrative content for the temporary /design-preview page only.
 * Not verified facts about Ejisu Onaa — replace with approved copy later.
 */

export const previewImages = {
  landscape: {
    src: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1600&q=80',
    alt: 'Illustrative West African landscape under soft daylight',
  },
  community: {
    src: 'https://images.unsplash.com/photo-1489392191049-8846257d1e04?auto=format&fit=crop&w=1200&q=80',
    alt: 'Illustrative rural community path lined with trees',
  },
  architecture: {
    src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Illustrative traditional architecture silhouette at dusk',
  },
  industry: {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    alt: 'Illustrative industrial development scene',
  },
} as const

export const previewOpportunities = [
  {
    title: 'Real estate & housing',
    sector: 'Real estate',
    summary:
      'Illustrative theme for residential and mixed-use development conversations with credible partners.',
    imageSrc: previewImages.community.src,
    imageAlt: previewImages.community.alt,
  },
  {
    title: 'Commercial & industrial',
    sector: 'Commerce',
    summary:
      'Illustrative framing for enterprise, logistics and light industrial collaboration themes.',
    imageSrc: previewImages.industry.src,
    imageAlt: previewImages.industry.alt,
  },
  {
    title: 'Sustainability pathways',
    sector: 'Sustainability',
    summary:
      'Illustrative space for waste management, recycling and long-term community development dialogue.',
    imageSrc: previewImages.landscape.src,
    imageAlt: previewImages.landscape.alt,
  },
] as const

export const brandSwatches = [
  {
    name: 'Forest green',
    token: '--brand-forest-green',
    hex: '#173D32',
    className: 'bg-forest-green',
  },
  {
    name: 'Heritage gold',
    token: '--brand-heritage-gold',
    hex: '#D1AD69',
    className: 'bg-heritage-gold',
  },
  {
    name: 'Warm ivory',
    token: '--brand-warm-ivory',
    hex: '#F7F5EF',
    className: 'bg-warm-ivory ring-1 ring-border',
  },
  {
    name: 'Charcoal',
    token: '--brand-charcoal',
    hex: '#252C29',
    className: 'bg-charcoal',
  },
  {
    name: 'Soft sage',
    token: '--brand-soft-sage',
    hex: '#E8EEE8',
    className: 'bg-soft-sage ring-1 ring-border',
  },
] as const

export const semanticSwatches = [
  { name: 'Background', token: '--background', className: 'bg-background ring-1 ring-border' },
  { name: 'Foreground', token: '--foreground', className: 'bg-foreground' },
  { name: 'Primary', token: '--primary', className: 'bg-primary' },
  { name: 'Secondary', token: '--secondary', className: 'bg-secondary ring-1 ring-border' },
  { name: 'Accent', token: '--accent', className: 'bg-accent' },
  { name: 'Muted', token: '--muted', className: 'bg-muted ring-1 ring-border' },
  { name: 'Card', token: '--card', className: 'bg-card ring-1 ring-border' },
  { name: 'Border', token: '--border', className: 'bg-border' },
  { name: 'Ring', token: '--ring', className: 'bg-ring' },
] as const
