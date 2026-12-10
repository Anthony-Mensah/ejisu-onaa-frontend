import { Link } from 'react-router-dom'

import { OpportunitiesCta } from '@/components/opportunities/OpportunitiesCta'
import { OpportunitiesEngage } from '@/components/opportunities/OpportunitiesEngage'
import { OpportunitiesOverview } from '@/components/opportunities/OpportunitiesOverview'
import { OpportunitySector } from '@/components/opportunities/OpportunitySector'
import { PageHero } from '@/components/PageHero'
import { Button } from '@/components/ui/button'
import { media } from '@/data/media'

export function InvestmentOpportunitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Investment"
        title="Explore Investment Opportunities."
        description="Discover areas where investors, developers and development partners may contribute to Ejisu Onaa's development vision."
        image={media.rammedEarth.houseTwo}
        size="editorial"
        actions={
          <Button variant="accent" size="lg" asChild>
            <Link to="/contact">Start an Enquiry</Link>
          </Button>
        }
      />

      <OpportunitiesOverview />

      <OpportunitySector
        id="real-estate"
        eyebrow="Real estate & housing"
        title="Creating places to live and grow."
        tone="ivory"
        image={media.rammedEarth.houseOne}
        secondaryImage={media.rammedEarth.houseTwo}
        lead={
          <>
            The initiative is open to conversations about residential development
            and responsible approaches to housing—including interest in
            sustainable building concepts such as rammed-earth construction
            associated with construction partners.
          </>
        }
        points={[
          'Residential development themes for careful partnership dialogue',
          'Interest in responsible land development processes',
          'Sustainable housing concepts, including earth-based architecture',
          'No specific parcels, prices or ownership claims are listed here',
        ]}
        note="Specific land opportunities and documentation must be verified through the authorised traditional leadership and relevant professionals. This section does not advertise available inventory."
      />

      <OpportunitySector
        id="mining"
        eyebrow="Mining & minerals"
        title="Exploring responsible mineral-related partnerships."
        tone="sage"
        reverse
        image={media.opportunities.goldOre}
        lead={
          <>
            Ejisu Onaa is interested in engaging credible mining and
            mineral-sector companies where opportunities can be properly
            established through assessment and lawful process.
          </>
        }
        points={[
          'Dialogue with credible mineral-sector organisations',
          'Geological assessment is a separate, professional requirement',
          'Regulatory approvals and mining licences are not granted by enquiry',
          'No claim of confirmed reserves or granted mining rights is made here',
        ]}
        note="Investors cannot commence mining based solely on an enquiry. Any next steps depend on verification, licensing and applicable national frameworks. Imagery is thematic and does not depict a verified deposit."
      />

      <OpportunitySector
        id="commercial"
        eyebrow="Commercial & industrial"
        title="Creating opportunities for enterprise and industry."
        tone="forest"
        image={media.expressRoad.photos.expressRoad}
        lead={
          <>
            The ambition is to attract businesses, commercial developers and
            industrial partners interested in contributing to economic activity
            and community development—including opportunities that may grow with
            improved regional connectivity.
          </>
        }
        points={[
          'Commercial development conversations with credible operators',
          'Industrial partnership themes tied to local economic activity',
          'No invented factories, employers or approved industrial sites',
          'Progress depends on verified feasibility and authorised dialogue',
        ]}
        note="This section describes ambition and invitation—not an inventory of existing enterprises or employment figures."
      />

      <OpportunitySector
        id="recycling"
        eyebrow="Waste management & recycling"
        title="Turning environmental challenges into opportunities."
        tone="ivory"
        reverse
        image={media.opportunities.recyclables}
        lead={
          <>
            The initiative is interested in credible organisations and investors
            who can help explore practical solutions for waste and environmental
            sustainability.
          </>
        }
        points={[
          'Solid-waste collection and recycling themes',
          'Liquid-waste management ambitions',
          'Recycling infrastructure partnership conversations',
          'Environmental sustainability collaborations',
        ]}
        note="No operational recycling plants or completed programmes are claimed here unless verified information is published."
      />

      <OpportunitiesEngage />
      <OpportunitiesCta />
    </main>
  )
}
