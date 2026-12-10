import { DevCta } from '@/components/development/DevCta'
import { DevParticipation } from '@/components/development/DevParticipation'
import { DevPartnerships } from '@/components/development/DevPartnerships'
import { DevProjects } from '@/components/development/DevProjects'
import { DevVision } from '@/components/development/DevVision'
import { PageHero } from '@/components/PageHero'
import { images } from '@/data/images'

export function DevelopmentSustainabilityPage() {
  return (
    <main>
      <PageHero
        eyebrow="Development & Sustainability"
        title="Progress that honours where we come from."
        description="From operational community projects to a formally launched 200-acre development, explore the initiatives shaping Ejisu Onaa’s future—presented with care for what is verified."
        image={images.development.hero}
        size="editorial"
      />
      <DevVision />
      <DevProjects />
      <DevParticipation />
      <DevPartnerships />
      <DevCta />
    </main>
  )
}
