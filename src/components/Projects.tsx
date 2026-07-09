import { PROJECTS } from '../data/content'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-t-border bg-t-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / 02 — Work
            </p>
            <h2
              id="projects-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Featured Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm text-t-muted">
            A selection of recent work across product interfaces, editorial
            surfaces and internal tooling.
          </p>
        </div>

        <ul className="mt-12 grid gap-px border border-t-border bg-t-border sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </section>
  )
}
