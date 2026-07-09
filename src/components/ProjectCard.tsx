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
  return (
    <li>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring group flex h-full flex-col justify-between gap-8 bg-white p-6 transition-colors duration-200 hover:bg-carbon-gray-20 dark:bg-carbon-gray-100-2 dark:hover:bg-carbon-gray-90"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
              {project.id} · {project.tag}
            </span>
            <ArrowUpRightIcon className="text-carbon-gray-70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-carbon-blue-60 dark:text-carbon-gray-80" />
          </div>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-carbon-gray-100 dark:text-carbon-gray-10">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-carbon-gray-90 dark:text-carbon-gray-30">
            {project.description}
          </p>
        </div>
        <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-carbon-blue-60 dark:text-carbon-blue-50">
          View project →
        </span>
      </a>
    </li>
  )
}
