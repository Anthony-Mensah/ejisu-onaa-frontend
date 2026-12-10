import { NewsCta } from '@/components/news/NewsCta'
import { NewsFeatured } from '@/components/news/NewsFeatured'
import { NewsListing } from '@/components/news/NewsListing'
import { PageHero } from '@/components/PageHero'
import { media } from '@/data/media'

export function NewsEventsPage() {
  return (
    <main>
      <PageHero
        eyebrow="News & Events"
        title="Stories, updates and developments."
        description="Follow announcements, community engagements and development milestones from the Ejisu Onaa Development Initiative."
        image={media.rammedEarth.houseOne}
        size="editorial"
      />
      <NewsFeatured />
      <NewsListing />
      <NewsCta />
    </main>
  )
}
