import { AboutCta } from '@/components/about/AboutCta'
import { AboutIdentity } from '@/components/about/AboutIdentity'
import { AboutPrinciples } from '@/components/about/AboutPrinciples'
import { PageHero } from '@/components/PageHero'
import { images } from '@/data/images'

export function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Ejisu Onaa"
        title="Discover Ejisu Onaa."
        description="A traditional community in the Ashanti Region of Ghana, with a vision for meaningful development and lasting partnerships."
        image={{ ...images.about.hero, credit: undefined }}
        size="editorial"
      />
      <AboutIdentity />
      <AboutPrinciples />
      <AboutCta />
    </main>
  )
}
