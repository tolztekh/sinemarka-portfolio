import { TOOLS, type ToolItem } from '../data/content'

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

function ToolCard({ tool }: { tool: ToolItem }) {
  return (
    <li>
      <a
        href={tool.href}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring group flex h-full flex-col justify-between gap-8 bg-t-card p-6 transition-colors duration-200 hover:bg-t-hover"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent-alt">
              {tool.id} · {tool.tag}
            </span>
            <ArrowUpRightIcon className="text-t-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-t-accent" />
          </div>
          <div className="mt-6 flex items-center gap-4">
            <img
              src={tool.logo}
              alt=""
              width="48"
              height="48"
              className="h-12 w-12 rounded-lg border border-t-border bg-white/10 object-contain p-1"
              loading="lazy"
            />
            <h3 className="text-xl font-semibold tracking-tight text-t-text">
              {tool.title}
            </h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-t-text-secondary">
            {tool.description}
          </p>
        </div>
        <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent transition-colors duration-200 group-hover:text-t-accent-alt">
          View repository →
        </span>
      </a>
    </li>
  )
}

export default function Tools() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="border-b border-t-border bg-t-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / 03 — Tools
            </p>
            <h2
              id="tools-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Tools & Extensions
            </h2>
          </div>
          <p className="max-w-sm text-sm text-t-muted">
            Small focused utilities and browser extensions built to solve specific
            everyday problems cleanly.
          </p>
        </div>

        <ul className="mt-12 grid gap-px border border-t-border bg-t-border lg:grid-cols-2">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </ul>
      </div>
    </section>
  )
}
