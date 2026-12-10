import { ArrowDownRight } from 'lucide-react'

import { Container } from '@/components/Container'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import type { MediaAsset } from '@/data/content-types'
import { media } from '@/data/media'
import { cn } from '@/lib/utils'

const sectors: {
  id: string
  title: string
  summary: string
  image: MediaAsset
  span: string
}[] = [
  {
    id: 'real-estate',
    title: 'Real Estate & Housing',
    summary: 'Residential and sustainable housing themes for careful conversation.',
    image: media.rammedEarth.houseOne,
    span: 'lg:col-span-7',
  },
  {
    id: 'mining',
    title: 'Mining & Minerals',
    summary: 'Mineral-sector dialogue subject to verification and licensing.',
    image: media.opportunities.goldOre,
    span: 'lg:col-span-5',
  },
  {
    id: 'commercial',
    title: 'Commercial & Industrial',
    summary: 'Enterprise and industrial collaboration for local economic activity.',
    image: media.expressRoad.photos.expressRoad,
    span: 'lg:col-span-5',
  },
  {
    id: 'recycling',
    title: 'Waste & Recycling',
    summary: 'Environmental infrastructure and circular-economy ambitions.',
    image: media.opportunities.recyclables,
    span: 'lg:col-span-7',
  },
]

export function OpportunitiesOverview() {
  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Opportunity themes"
            title="Four directions for careful conversation."
            description="These themes introduce areas where credible partners may engage. They are not listings of available assets or guaranteed programmes."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {sectors.map((sector) => (
            <RevealItem key={sector.id} className={cn(sector.span)}>
              <a
                href={`#${sector.id}`}
                className="group relative flex min-h-[16rem] flex-col overflow-hidden bg-forest-green text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold md:min-h-[18rem]"
              >
                <img
                  src={sector.image.src}
                  alt={sector.image.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-forest-green via-forest-green/50 to-transparent"
                  aria-hidden
                />
                <div className="relative mt-auto p-5 md:p-7">
                  <h3 className="font-heading text-xl text-warm-ivory md:text-2xl">
                    {sector.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-warm-ivory/75">
                    {sector.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-heritage-gold">
                    View theme
                    <ArrowDownRight className="size-4" />
                  </span>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
