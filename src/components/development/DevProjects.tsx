import { DevProjectSection } from '@/components/development/DevProjectSection'
import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { getDevelopmentPageProjects } from '@/data/projects'

const tones = ['ivory', 'sage', 'forest', 'ivory', 'sage'] as const

export function DevProjects() {
  const projects = getDevelopmentPageProjects()

  return (
    <>
      <section className="border-b border-border/50 bg-background py-8 md:py-10">
        <Container width="wide">
          <Reveal>
            <p className="text-eyebrow text-heritage-gold uppercase">
              Project showcase
            </p>
            <h2 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
              Initiatives underway in Ejisu Onaa.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">
              The sections below present confirmed projects and carefully framed
              initiatives. Jump to a project, or scroll the full showcase.
            </p>
            <a
              href="#waste-facility-briefing"
              className="mt-6 flex flex-col gap-1 border border-heritage-gold/50 bg-soft-sage/60 px-4 py-4 transition-colors hover:border-heritage-gold sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="block text-eyebrow text-heritage-gold uppercase">
                  Read this briefing
                </span>
                <span className="font-heading mt-1 block text-lg text-foreground sm:text-xl">
                  Onaa Waste to Resource Facility documentation (KIG 2026)
                </span>
              </span>
              <span className="text-sm font-medium text-forest-green underline decoration-heritage-gold/40 underline-offset-4">
                Open the briefing
              </span>
            </a>
            <nav
              aria-label="Development projects"
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2"
            >
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={`#${project.slug}`}
                  className="text-sm font-medium text-forest-green underline-offset-4 transition-colors hover:text-heritage-gold hover:underline"
                >
                  {project.title}
                </a>
              ))}
            </nav>
          </Reveal>
        </Container>
      </section>

      {projects.map((project, index) => (
        <DevProjectSection
          key={project.id}
          project={project}
          index={index}
          tone={tones[index % tones.length]}
        />
      ))}
    </>
  )
}
