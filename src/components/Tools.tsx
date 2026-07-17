import { Link } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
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

function FirefoxBadge({ href }: { href?: string }) {
  const { m } = useLocale()
  const badge = (
    <span className="firefox-store-badge" role="img" aria-label={m.a11y.firefoxBadge} />
  )

  if (!href) {
    return (
      <span className="inline-flex opacity-55" title={m.a11y.firefoxSoon}>
        {badge}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring inline-flex transition-opacity duration-200 hover:opacity-90"
      aria-label={m.a11y.firefoxBadge}
      onClick={(event) => event.stopPropagation()}
    >
      {badge}
    </a>
  )
}

function ChromeBadge({ href }: { href?: string }) {
  const { m } = useLocale()
  const badge = (
    <img
      src="/chrome-webstore.png"
      alt={m.a11y.chromeBadge}
      width="172"
      height="38"
      className="h-[38px] w-auto object-contain"
      loading="lazy"
    />
  )

  if (!href) {
    return (
      <span className="inline-flex opacity-55" title={m.a11y.chromeSoon}>
        {badge}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring inline-flex transition-opacity duration-200 hover:opacity-90"
      aria-label={m.a11y.chromeBadge}
      onClick={(event) => event.stopPropagation()}
    >
      {badge}
    </a>
  )
}

function ToolCard({
  tool,
  tag,
  description,
  cta,
}: {
  tool: ToolItem
  tag: string
  description: string
  cta: string
}) {
  const isExtension = tool.kind === 'extension'
  const cardClassName =
    'focus-ring relative z-10 flex flex-1 flex-col justify-between gap-8 p-6'
  const cardBody = (
    <>
      <div>
        <div className="flex items-center justify-between">
          <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent-alt">
            {tool.id} · {tag}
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
          <h3 className="text-xl font-semibold tracking-tight text-t-text">{tool.title}</h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-t-text-secondary">{description}</p>
      </div>
      <span className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent transition-colors duration-200 group-hover:text-t-accent-alt">
        {cta}
      </span>
    </>
  )

  return (
    <li className="group relative flex h-full flex-col overflow-hidden bg-t-card transition-colors duration-200 hover:bg-t-hover">
      {tool.banner ? (
        <div
          className="pointer-events-none absolute -bottom-8 left-[30%] w-[110%] origin-center -rotate-12 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-[0.3] motion-reduce:transition-none"
          aria-hidden="true"
        >
          <img
            src={tool.banner}
            alt=""
            width={640}
            height={320}
            className="w-full object-cover shadow-[0_20px_48px_rgba(0,0,0,0.35)]"
            loading="lazy"
          />
        </div>
      ) : null}

      {tool.productUrl ? (
        <Link to={tool.productUrl} className={cardClassName}>
          {cardBody}
        </Link>
      ) : (
        <a
          href={tool.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cardClassName}
        >
          {cardBody}
        </a>
      )}

      {isExtension && (
        <div className="relative z-10 flex flex-wrap items-center gap-3 border-t border-t-border px-6 py-4">
          <FirefoxBadge href={tool.firefoxUrl} />
          <ChromeBadge href={tool.chromeUrl} />
        </div>
      )}
    </li>
  )
}

export default function Tools() {
  const { m } = useLocale()

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="scroll-mt-16 border-b border-t-border bg-t-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              {m.tools.eyebrow}
            </p>
            <h2
              id="tools-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              {m.tools.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-t-muted">{m.tools.intro}</p>
        </div>

        <ul className="mt-12 grid gap-px border border-t-border bg-t-border lg:grid-cols-2">
          {TOOLS.map((tool) => {
            const copy = m.tools.items[tool.id as keyof typeof m.tools.items]
            return (
              <ToolCard
                key={tool.id}
                tool={tool}
                tag={copy.tag}
                description={copy.description}
                cta={tool.productUrl ? m.tools.viewProduct : m.tools.viewRepo}
              />
            )
          })}
        </ul>
      </div>
    </section>
  )
}
