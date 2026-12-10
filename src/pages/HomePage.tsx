import { HomeCommunity } from '@/components/home/HomeCommunity'
import { HomeCta } from '@/components/home/HomeCta'
import { HomeHero } from '@/components/home/HomeHero'
import { HomeNews } from '@/components/home/HomeNews'
import { HomeOpportunities } from '@/components/home/HomeOpportunities'
import { HomeProjects } from '@/components/home/HomeProjects'
import { HomeSustainability } from '@/components/home/HomeSustainability'
import { HomeVision } from '@/components/home/HomeVision'

/**
 * Homepage — editorial investment-promotion landing experience.
 */
export function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeCommunity />
      <HomeProjects />
      <HomeVision />
      <HomeOpportunities />
      <HomeSustainability />
      <HomeNews />
      <HomeCta />
    </main>
  )
}
