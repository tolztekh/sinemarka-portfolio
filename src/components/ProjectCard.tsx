import { useLocale } from '../context/LocaleContext'
import type { Project } from '../data/content'

interface ProjectCardProps {
  project: Project
}

function ArrowUpRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { m } = useLocale()

  return (
    <li>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring group flex h-full flex-col justify-between gap-8 bg-t-card p-6 transition-colors duration-200 hover:bg-t-hover"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent-alt">
              {project.id} · {project.tag}
            </span>
            <ArrowUpRightIcon className="text-t-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-t-accent" />
          </div>
          <h3 className="mt-6 flex items-center gap-3 text-xl font-semibold tracking-tight text-t-text">
            <img
              src={project.favicon}
              alt=""
              width="20"
              height="20"
              className="h-5 w-5 rounded-sm object-contain"
              loading="lazy"
            />
            <span>{project.title}</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-t-text-secondary">
            {project.description}
          </p>
        </div>
        <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent transition-colors duration-200 group-hover:text-t-accent-alt">
          {m.projects.viewProject}
        </span>
      </a>
    </li>
  )
}
