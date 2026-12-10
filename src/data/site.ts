/**
 * Site-wide identity constants for the Ejisu Onaa Development Initiative.
 * Keep factual claims out of this file until they are verified.
 */
export const site = {
  name: 'Ejisu Onaa Development Initiative',
  shortName: 'Ejisu Onaa',
  tagline: 'Heritage. Opportunity. Progress.',
  region: 'Ashanti Region, Ghana',
  description:
    'A community-led initiative inviting credible investors, developers and development partners to explore sustainable progress in Ejisu Onaa.',
} as const

export const navItems = [
  { label: 'Home', shortLabel: 'Home', path: '/' },
  { label: 'About Ejisu Onaa', shortLabel: 'About', path: '/about' },
  {
    label: 'Investment Opportunities',
    shortLabel: 'Opportunities',
    path: '/opportunities',
    children: [
      {
        label: 'Overview',
        description: 'Explore investment themes and partnership dialogue.',
        path: '/opportunities',
      },
      {
        label: 'Real estate & housing',
        description: 'Illustrative theme for residential and mixed-use conversations.',
        path: '/opportunities',
      },
      {
        label: 'Mining & minerals',
        description: 'Illustrative theme for mineral-related investment dialogue.',
        path: '/opportunities',
      },
      {
        label: 'Commercial & industrial',
        description: 'Illustrative theme for enterprise and industrial collaboration.',
        path: '/opportunities',
      },
      {
        label: 'Waste & recycling',
        description: 'Illustrative theme for circular and sustainability partnerships.',
        path: '/opportunities',
      },
    ],
  },
  {
    label: 'Development & Sustainability',
    shortLabel: 'Development',
    path: '/development',
  },
  { label: 'News & Events', shortLabel: 'News', path: '/news' },
  { label: 'Gallery', shortLabel: 'Gallery', path: '/gallery' },
  { label: 'Contact', shortLabel: 'Contact', path: '/contact' },
] as const

export const opportunityLinks = [
  { label: 'Real estate & housing', path: '/opportunities' },
  { label: 'Mining & minerals', path: '/opportunities' },
  { label: 'Commercial & industrial', path: '/opportunities' },
  { label: 'Waste management & recycling', path: '/opportunities' },
  { label: 'Sustainable community development', path: '/development' },
] as const

/** Placeholder contact details — replace with verified information. */
export const contactPlaceholders = {
  email: 'anaastoolland@gmail.com',
  phone: '+233 [phone to be confirmed]',
  address: 'Ejisu Onaa, Ashanti Region, Ghana — [full address to be confirmed]',
} as const

/** Placeholder social channels — replace with official profiles when available. */
export const socialPlaceholders = [
  { label: 'LinkedIn', href: '#' },
  { label: 'X (Twitter)', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
] as const

export type NavItem = (typeof navItems)[number]
