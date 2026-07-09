const STATS = [
  { label: 'Based', value: 'Istanbul, TR' },
  { label: 'Focus', value: 'Web · UI' },
  { label: 'Stack', value: 'React · TS' },
  { label: 'Status', value: 'Available' },
] as const

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-carbon-gray-20 dark:border-carbon-gray-100-2"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,var(--tw-gradient-from)_1px,transparent_1px),linear-gradient(to_bottom,var(--tw-gradient-from)_1px,transparent_1px)] [background-size:64px_64px] [--tw-gradient-from:#e0e0e0] [mask-image:radial-gradient(ellipse_at_30%_40%,black_40%,transparent_75%)] dark:opacity-25 dark:[--tw-gradient-from:#393939]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-carbon-gray-70 dark:text-carbon-gray-80">
          / Portfolio — Sinemarka
        </p>

        <h1
          id="hero-heading"
          className="mt-6 max-w-4xl text-5xl font-semibold leading-none tracking-tight text-carbon-gray-100 dark:text-carbon-gray-10 md:text-6xl lg:text-7xl"
        >
          Bilal Gümüş
        </h1>

        <p className="mt-6 max-w-xl text-2xl font-light text-carbon-gray-90 dark:text-carbon-gray-30 md:text-3xl">
          Web Developer · Sinemarka
        </p>

        <p className="mt-6 max-w-xl text-base text-carbon-gray-70 dark:text-carbon-gray-80 md:text-lg">
          Crafting modern web experiences with precision and passion — structured
          interfaces, accessible defaults, and considered typography.
        </p>

        <div className="mt-10 flex flex-wrap gap-px">
          <a
            href="#projects"
            className="focus-ring group inline-flex min-w-48 items-center justify-between gap-8 bg-carbon-blue-60 px-4 py-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-carbon-blue-70 md:min-w-64"
          >
            View Projects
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
            className="focus-ring group inline-flex min-w-48 items-center justify-between gap-8 border border-carbon-gray-100 px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-carbon-gray-100 hover:text-carbon-gray-10 dark:border-carbon-gray-10 dark:text-carbon-gray-10 dark:hover:bg-carbon-gray-10 dark:hover:text-carbon-gray-100"
          >
            Get in touch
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

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-px border border-carbon-gray-20 bg-carbon-gray-20 dark:border-carbon-gray-100-2 dark:bg-carbon-gray-100-2 md:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-carbon-gray-10 p-4 dark:bg-carbon-gray-100"
            >
              <dt className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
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
