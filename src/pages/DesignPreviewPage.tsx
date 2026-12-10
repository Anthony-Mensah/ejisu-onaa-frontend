import type { ReactNode } from 'react'
import { ArrowRight, Menu } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

import { BrandLogo } from '@/components/BrandLogo'
import { Container } from '@/components/Container'
import { ContentPanel } from '@/components/ContentPanel'
import { MediaFrame } from '@/components/MediaFrame'
import { OpportunityCard } from '@/components/OpportunityCard'
import { SectionHeading } from '@/components/SectionHeading'
import { TextLink } from '@/components/TextLink'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import {
  brandSwatches,
  previewImages,
  previewOpportunities,
  semanticSwatches,
} from '@/data/design-preview'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

function PreviewSection({
  id,
  children,
  className,
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn('py-[var(--section-space)]', className)}
    >
      <Container>{children}</Container>
    </section>
  )
}

function Swatch({
  name,
  token,
  hex,
  className,
}: {
  name: string
  token: string
  hex?: string
  className: string
}) {
  return (
    <div className="space-y-3">
      <div
        className={cn('aspect-[5/4] rounded-lg shadow-soft', className)}
        aria-hidden
      />
      <div>
        <p className="font-medium text-foreground">{name}</p>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">{token}</p>
        {hex ? (
          <p className="mt-0.5 font-mono text-xs text-muted-foreground">{hex}</p>
        ) : null}
      </div>
    </div>
  )
}

/**
 * Temporary brand / design-system presentation.
 * Not part of the public site information architecture.
 */
export function DesignPreviewPage() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="bg-background">
      {/* Intro */}
      <header className="relative overflow-hidden bg-forest-green text-warm-ivory">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 20% 20%, rgb(209 173 105 / 0.35), transparent 50%), radial-gradient(ellipse at 80% 0%, rgb(247 245 239 / 0.08), transparent 40%)',
          }}
          aria-hidden
        />
        <Container className="relative py-8 md:py-10">
          <div className="flex items-center justify-between gap-6">
            <BrandLogo tone="on-dark" />
            <Badge variant="outline" className="border-warm-ivory/25 text-warm-ivory">
              Temporary preview
            </Badge>
          </div>
        </Container>
        <Container className="relative pb-16 pt-6 md:pb-24 md:pt-10">
          <p className="text-eyebrow text-heritage-gold uppercase">
            Design system · Stage 2
          </p>
          <h1 className="font-heading text-display mt-5 max-w-4xl text-warm-ivory">
            Heritage. Opportunity. Progress.
          </h1>
          <p className="text-body mt-6 max-w-2xl text-warm-ivory/75">
            A living presentation of the Ejisu Onaa Development Initiative visual
            language—colours, type, components and editorial patterns that will
            underpin the public website. Sample content here is{' '}
            <span className="text-heritage-gold">illustrative only</span>.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="accent" size="lg" asChild>
              <a href="#colours">Review colours</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-ivory/30 bg-transparent text-warm-ivory hover:bg-warm-ivory/10 hover:text-warm-ivory"
              asChild
            >
              <a href="#components">View components</a>
            </Button>
          </div>
          {reduceMotion ? (
            <p className="mt-6 text-xs text-warm-ivory/55">
              Reduced motion is active — transitions are minimised.
            </p>
          ) : null}
        </Container>
      </header>

      {/* Colours */}
      <PreviewSection id="colours">
        <SectionHeading
          eyebrow="Palette"
          title="Brand colours"
          description="HEX values live once as CSS custom properties. Semantic tokens and Tailwind utilities both reference them."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {brandSwatches.map((swatch) => (
            <Swatch key={swatch.token} {...swatch} />
          ))}
        </div>

        <Separator className="my-14" />

        <SectionHeading
          eyebrow="Semantics"
          title="Interface tokens"
          size="section"
          description="Mapped for shadcn/ui theming—backgrounds, text, surfaces, accents, borders and focus rings."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {semanticSwatches.map((swatch) => (
            <Swatch key={swatch.token} {...swatch} />
          ))}
        </div>
      </PreviewSection>

      {/* Typography */}
      <PreviewSection id="typography" className="bg-soft-sage/50">
        <SectionHeading
          eyebrow="Typography"
          title="Editorial hierarchy"
          description="Playfair Display for headings. Inter for body and interface. Line lengths kept readable."
        />
        <div className="mt-12 space-y-10 rounded-lg bg-card p-6 shadow-soft sm:p-10">
          <div>
            <p className="text-eyebrow text-heritage-gold uppercase">Display</p>
            <p className="font-heading text-display mt-2 text-foreground">
              Ejisu Onaa
            </p>
          </div>
          <div>
            <p className="text-eyebrow text-muted-foreground uppercase">
              Page heading
            </p>
            <p className="font-heading text-page mt-2">
              A community-led development initiative
            </p>
          </div>
          <div>
            <p className="text-eyebrow text-muted-foreground uppercase">
              Section heading
            </p>
            <p className="font-heading text-section mt-2">
              Investment themes for dialogue
            </p>
          </div>
          <div>
            <p className="text-eyebrow text-muted-foreground uppercase">
              Subheading
            </p>
            <p className="font-heading text-subheading mt-2">
              Rooted in place, open to partnership
            </p>
          </div>
          <div className="max-w-2xl">
            <p className="text-eyebrow text-muted-foreground uppercase">Body</p>
            <p className="text-body mt-2 text-foreground">
              The website introduces {site.shortName} and invites credible
              investors, developers and development partners to explore themes
              across housing, commerce, sustainability and community progress—
              without presenting unverified claims as fact.
            </p>
            <p className="text-body-sm mt-4 text-muted-foreground">
              Small supporting text accompanies captions, metadata and quieter
              interface guidance across forms and footers.
            </p>
            <p className="text-eyebrow mt-6 text-heritage-gold uppercase">
              Eyebrow / label · Ashanti Region, Ghana
            </p>
          </div>
        </div>
      </PreviewSection>

      {/* Brand + container */}
      <PreviewSection id="layout">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="Identity"
            title="Brand mark & containers"
            description="Official mark with optional wordmark. Containers define gutters and reading measure."
          />
          <div className="flex flex-wrap items-end gap-8 rounded-lg bg-card p-6 ring-1 ring-border/20 sm:p-8">
            <BrandLogo showWordmark={false} />
            <BrandLogo />
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <div className="rounded-lg bg-forest-green px-4 py-6 text-center text-sm text-warm-ivory/80">
            Wide container · max-width var(--container-wide)
          </div>
          <Container>
            <div className="rounded-lg bg-soft-sage px-4 py-6 text-center text-sm text-muted-foreground">
              Default container · max-width var(--container-max) with responsive
              gutters
            </div>
          </Container>
          <Container width="narrow">
            <div className="rounded-lg bg-card px-4 py-6 text-center text-sm text-muted-foreground ring-1 ring-border/20">
              Narrow container · long-form reading measure
            </div>
          </Container>
        </div>
      </PreviewSection>

      {/* Buttons & links */}
      <PreviewSection id="components" className="bg-card">
        <SectionHeading
          eyebrow="Actions"
          title="Buttons, links & focus"
          description="Primary forest green, accent heritage gold, quiet secondary and ghost treatments. Focus rings use gold."
        />

        <div className="mt-12 space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link button</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">
              Large CTA
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
          <p className="text-body text-muted-foreground">
            Inline narrative link:{' '}
            <TextLink to="/contact">Make an enquiry</TextLink> about partnership
            themes. External example:{' '}
            <TextLink href="https://www.ghana.gov.gh/" target="_blank" rel="noreferrer">
              Ghana.gov.gh
            </TextLink>
            .
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>Primary</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </div>
      </PreviewSection>

      {/* Opportunity cards */}
      <PreviewSection id="opportunities">
        <SectionHeading
          eyebrow="Patterns"
          title="Opportunity cards"
          description="Reusable sector teasers built on shadcn Card. Imagery and copy below are illustrative placeholders."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {previewOpportunities.map((item) => (
            <OpportunityCard
              key={item.title}
              title={item.title}
              summary={item.summary}
              sector={item.sector}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              href="/opportunities"
              illustrative
            />
          ))}
        </div>
      </PreviewSection>

      {/* Content panels + media */}
      <PreviewSection id="editorial" className="bg-soft-sage/40">
        <SectionHeading
          eyebrow="Editorial"
          title="Panels & photography"
          description="Content panels carry quiet exposition. Media frames present place with captions that stay honest about illustrative assets."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <ContentPanel eyebrow="Vision" title="Rooted progress" tone="ivory">
            <p>
              Illustrative copy: the initiative positions traditional stewardship
              alongside modern partnership conversations.
            </p>
          </ContentPanel>
          <ContentPanel eyebrow="Approach" title="Careful invitation" tone="sage">
            <p>
              Illustrative copy: language favours themes and dialogue over
              invented inventories, returns or guarantees.
            </p>
          </ContentPanel>
          <ContentPanel eyebrow="Place" title="Ashanti context" tone="forest">
            <p>
              Illustrative copy: forest green and heritage gold echo land and
              ceremony without becoming costume.
            </p>
          </ContentPanel>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <MediaFrame
            {...previewImages.landscape}
            aspect="wide"
            caption="Illustrative placeholder — replace with approved Ejisu Onaa photography."
            credit="Temporary remote asset"
          />
          <MediaFrame
            {...previewImages.architecture}
            aspect="photo"
            caption="Illustrative atmosphere reference for heritage-led storytelling."
            credit="Temporary remote asset"
          />
        </div>
      </PreviewSection>

      {/* Forms + overlays */}
      <PreviewSection id="forms">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Forms"
              title="Enquiry fields"
              description="Calm institutional inputs with generous targets and gold focus rings."
            />
            <form
              className="mt-8 space-y-5 rounded-lg bg-card p-6 shadow-soft sm:p-8"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="space-y-2">
                <Label htmlFor="preview-name">Full name</Label>
                <Input id="preview-name" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preview-org">Organisation</Label>
                <Input id="preview-org" placeholder="Organisation name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preview-message">Message</Label>
                <Textarea
                  id="preview-message"
                  placeholder="Share the nature of your interest…"
                />
              </div>
              <Button type="submit">Submit enquiry</Button>
            </form>
          </div>

          <div>
            <SectionHeading
              eyebrow="Overlays"
              title="Dialog, sheet & accordion"
              description="Functional primitives from shadcn/ui, styled through our tokens."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Partnership enquiry</DialogTitle>
                    <DialogDescription>
                      Illustrative dialog pattern for confirmations and focused
                      messages. No submission is processed on this preview.
                    </DialogDescription>
                  </DialogHeader>
                  <Button className="mt-2">Acknowledge</Button>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="secondary">
                    <Menu />
                    Open sheet
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Mobile navigation pattern</SheetTitle>
                    <SheetDescription>
                      Sheet will host responsive navigation chrome when site
                      headers are implemented.
                    </SheetDescription>
                  </SheetHeader>
                  <nav className="mt-8 flex flex-col gap-3 px-4">
                    <TextLink to="/about">About Ejisu Onaa</TextLink>
                    <TextLink to="/opportunities">
                      Investment Opportunities
                    </TextLink>
                    <TextLink to="/contact">Contact</TextLink>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>

            <Accordion type="single" collapsible className="mt-8 rounded-lg bg-card px-4 shadow-soft">
              <AccordionItem value="accuracy">
                <AccordionTrigger>Content accuracy</AccordionTrigger>
                <AccordionContent>
                  Preview copy must not invent land ownership, mineral reserves,
                  returns or partnerships. Label illustrative material clearly.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="motion">
                <AccordionTrigger>Motion conventions</AccordionTrigger>
                <AccordionContent>
                  Subtle hover lifts and short colour transitions only. Elaborate
                  scroll choreography waits for real page builds. Reduced motion
                  is respected.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="next">
                <AccordionTrigger>What comes next</AccordionTrigger>
                <AccordionContent>
                  Homepage and subsequent pages will reuse these tokens and
                  components—without rebuilding a parallel UI kit.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </PreviewSection>

      <footer className="border-t border-border/60 bg-forest-green py-10 text-warm-ivory">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg">{site.name}</p>
            <p className="mt-1 text-sm text-warm-ivory/65">{site.tagline}</p>
          </div>
          <p className="text-sm text-warm-ivory/55">
            Design preview only · not a public content page
          </p>
        </Container>
      </footer>
    </div>
  )
}
