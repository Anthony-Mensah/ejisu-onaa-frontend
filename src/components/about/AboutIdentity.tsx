import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { images } from '@/data/images'

const facts = [
  { label: 'Location', value: 'Ashanti Region, Ghana' },
  { label: 'Stewardship', value: 'Traditional leadership of Ejisu Onaa' },
  {
    label: 'Focus',
    value: 'Housing, infrastructure, agriculture and partnerships',
  },
] as const

export function AboutIdentity() {
  const image = images.about.heritage

  return (
    <section className="bg-background py-[var(--section-space)]">
      <Container width="wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who we are"
              title="A place. A people. A shared vision."
              description={
                <>
                  Ejisu Onaa is a traditional community in the Ashanti Region of
                  Ghana. Guided by its traditional leadership, the community is
                  pursuing development that honours its heritage while creating
                  lasting opportunity for future generations.
                </>
              }
            />

            <dl className="mt-10 divide-y divide-border border-y border-border">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="text-xs font-medium tracking-[0.14em] text-heritage-gold uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-[0.9375rem] text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.06}>
            <div className="group aspect-[4/3] overflow-hidden bg-soft-sage">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
