import { ContactCta } from '@/components/contact/ContactCta'
import { ContactIntro } from '@/components/contact/ContactIntro'
import { ContactPanel } from '@/components/contact/ContactPanel'
import { PageHero } from '@/components/PageHero'
import { images } from '@/data/images'

export function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        description="Connect with the initiative to discuss development interests, partnership ideas and opportunities for collaboration."
        image={images.contact.hero}
        size="compact"
      />
      <ContactIntro />
      <ContactPanel />
      <ContactCta />
    </main>
  )
}
