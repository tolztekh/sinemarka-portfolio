import { useLocale } from '../context/LocaleContext'

export default function Hero() {
  const { m } = useLocale()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-t-border"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,var(--t-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--t-grid)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_40%,black_40%,transparent_75%)] dark:opacity-25 rose:opacity-35"
        aria-hidden="true"
      />
      <div
        className="section-texture pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
          {m.hero.eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="mt-6 max-w-4xl text-5xl font-semibold leading-none tracking-tight text-t-text md:text-6xl lg:text-7xl"
        >
          Bilal Gümüş
        </h1>

        <p className="mt-6 max-w-xl text-2xl font-light text-t-text-secondary md:text-3xl">
          {m.hero.role}
        </p>

        <p className="mt-6 max-w-xl text-base text-t-muted md:text-lg">{m.hero.blurb}</p>

        <div className="mt-10 flex max-w-3xl flex-nowrap gap-px sm:flex-wrap">
          <a
            href="#projects"
            className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 bg-t-accent px-4 py-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover sm:min-w-48 sm:flex-none md:min-w-64"
          >
            {m.hero.viewProjects}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <a
            href="#contact"
            className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 border border-white bg-white px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white sm:min-w-48 sm:flex-none md:min-w-64"
          >
            {m.hero.getInTouch}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-px border border-t-border bg-t-border md:grid-cols-4">
          {m.hero.stats.map((stat) => (
            <div key={stat.label} className="bg-t-bg p-4">
              <dt className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-muted">
                {stat.label}
              </dt>
              <dd className="mt-2 text-sm font-medium">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
