import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import type { MediaAsset } from '@/data/content-types'
import { media } from '@/data/media'
import { cn } from '@/lib/utils'

type OpportunityItem = {
  title: string
  description: string
  href: string
  image: MediaAsset
  featured?: boolean
}

const opportunities: OpportunityItem[] = [
  {
    title: 'Real Estate & Housing',
    description:
      'Explore residential development themes and the vision for sustainable housing in Ejisu Onaa.',
    href: '/opportunities#real-estate',
    image: media.rammedEarth.houseOne,
    featured: true,
  },
  {
    title: 'Mining & Minerals',
    description:
      'Explore potential mineral-related partnership conversations, subject to verification and licensing.',
    href: '/opportunities#mining',
    image: media.opportunities.goldOre,
  },
  {
    title: 'Commercial & Industrial Development',
    description:
      'Space for businesses and industries interested in contributing to local economic development.',
    href: '/opportunities#commercial',
    image: media.expressRoad.photos.expressRoad,
  },
  {
    title: 'Waste Management & Recycling',
    description:
      'Explore ambitions around responsible waste management, recycling and circular approaches.',
    href: '/opportunities#recycling',
    image: media.opportunities.recyclables,
  },
]

function OpportunityTile({
  item,
  className,
}: {
  item: OpportunityItem
  className?: string
}) {
  return (
    <Link
      to={item.href}
      className={cn(
        'group relative flex flex-col overflow-hidden bg-forest-green text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          item.featured ? 'min-h-[22rem] flex-1 md:min-h-[28rem]' : 'aspect-[5/4]',
        )}
      >
        <img
          src={item.image.src}
          alt={item.image.alt}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-forest-green via-forest-green/45 to-transparent"
          aria-hidden
        />
      </div>
      <div
        className={cn(
          'relative flex flex-1 flex-col justify-end p-5 md:p-7',
          item.featured && 'md:absolute md:inset-x-0 md:bottom-0 md:p-8 lg:p-10',
        )}
      >
        <h3
          className={cn(
            'font-heading leading-snug text-warm-ivory',
            item.featured ? 'text-2xl md:text-3xl' : 'text-xl',
          )}
        >
          {item.title}
        </h3>
        <p
          className={cn(
            'mt-3 text-warm-ivory/75',
            item.featured ? 'max-w-md text-sm md:text-base' : 'text-sm',
          )}
        >
          {item.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-heritage-gold">
          Discover more
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}

export function HomeOpportunities() {
  const [featured, ...rest] = opportunities

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Investment & partnership"
              title="Where opportunity meets possibility."
              description="Ejisu Onaa welcomes credible engagement around development opportunities and partnerships. Themes below introduce areas for conversation—not packaged investment products, land listings or guaranteed returns."
            />
            <TextLink to="/opportunities" className="shrink-0 lg:mb-1">
              View all opportunities
            </TextLink>
          </div>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          <RevealItem className="md:col-span-2 lg:col-span-7">
            <OpportunityTile item={featured} className="h-full min-h-[24rem]" />
          </RevealItem>
          <RevealItem className="lg:col-span-5">
            <OpportunityTile item={rest[0]} className="h-full" />
          </RevealItem>
          <RevealItem className="lg:col-span-5">
            <OpportunityTile item={rest[1]} className="h-full" />
          </RevealItem>
          <RevealItem className="lg:col-span-7">
            <OpportunityTile item={rest[2]} className="h-full" />
          </RevealItem>
        </RevealGroup>

        <p className="mt-6 text-xs tracking-wide text-muted-foreground uppercase">
          Housing and commercial tiles use community project photography.
          Mining and waste tiles are thematic illustrations—not verified deposits
          or facilities.
        </p>
      </Container>
    </section>
  )
}
