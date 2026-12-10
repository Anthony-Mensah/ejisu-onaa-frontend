import { Link } from 'react-router-dom'

import { Container } from '@/components/Container'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'

type PagePlaceholderProps = {
  title: string
  description: string
  eyebrow?: string
}

/**
 * Lightweight route shell used until detailed page content is implemented.
 */
export function PagePlaceholder({
  title,
  description,
  eyebrow = 'Coming next',
}: PagePlaceholderProps) {
  return (
    <main className="flex-1">
      <div className="border-b border-border/60 bg-soft-sage/40">
        <Container className="py-16 md:py-24">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            size="page"
            titleAs="h1"
          />
          <p className="text-body-sm mt-8 max-w-xl text-muted-foreground">
            This route is active for navigation testing. Detailed content for
            this page will be implemented in a later stage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </Container>
      </div>
    </main>
  )
}
