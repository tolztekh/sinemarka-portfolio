import ScreenshotGallery from '../components/ScreenshotGallery'
import {
  DEPREM_FEATURES,
  DEPREM_SCREENSHOTS,
  DEPREM_SOURCES,
  DEPREM_STEPS,
  DEPREM_TAKIBI,
} from '../data/depremTakibi'

function ArrowIcon() {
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
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export default function DepremTakibiPage() {
  return (
    <main id="main">
      <section
        className="relative overflow-hidden border-b border-t-border"
        aria-labelledby="deprem-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,var(--t-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--t-grid)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_40%,black_40%,transparent_75%)] dark:opacity-25"
          aria-hidden="true"
        />
        <div
          className="section-texture pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 md:px-8 md:pt-16">
          <img
            src={DEPREM_TAKIBI.banner}
            alt={`${DEPREM_TAKIBI.name} — live seismic monitoring for Turkey`}
            className="w-full border border-t-border object-cover"
            width={1280}
            height={640}
            fetchPriority="high"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:px-8 md:py-20">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / Web app · PWA
            </p>
            <div className="mt-6 flex items-center gap-4">
              <img
                src={DEPREM_TAKIBI.logo}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-lg border border-t-border bg-white/10 object-contain p-1"
              />
              <div>
                <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent-alt">
                  Turkey · Live
                </p>
                <h1
                  id="deprem-heading"
                  className="text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
                >
                  {DEPREM_TAKIBI.name}
                </h1>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-2xl font-light text-t-text-secondary">
              Real-time earthquake monitoring{' '}
              <span className="text-t-accent">with map, filters, and SOS</span>
            </p>
            <p className="mt-6 max-w-xl text-base text-t-muted md:text-lg">
              Aggregates Kandilli, AFAD, and USGS feeds, plots events on an interactive map,
              and keeps emergency contacts one tap away — built as an installable PWA.
            </p>

            <div className="mt-10 flex max-w-3xl flex-nowrap gap-px sm:flex-wrap">
              <a
                href={DEPREM_TAKIBI.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 bg-t-accent px-4 py-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover sm:min-w-48 sm:flex-none md:min-w-64"
              >
                Open live app
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <a
                href="#features"
                className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 border border-white bg-white px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white sm:min-w-48 sm:flex-none md:min-w-64"
              >
                See features
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
              <li>Kandilli · AFAD · USGS</li>
              <li>No account</li>
              <li>Installable PWA</li>
              <li>SOS · 112 / 122</li>
            </ul>
          </div>

          <div className="border border-t-border bg-t-card p-6" aria-hidden="true">
            <p className="font-semibold tracking-tight">Live monitoring</p>
            <div className="mt-4 grid grid-cols-2 gap-px border border-t-border bg-t-border sm:grid-cols-3">
              {[
                { label: 'Poll', value: '60s' },
                { label: 'Sources', value: '3' },
                { label: 'Filters', value: '3+' },
              ].map((stat) => (
                <div key={stat.label} className="bg-t-bg p-3 text-center">
                  <strong className="block text-base text-t-text">{stat.value}</strong>
                  <span className="font-plex-mono text-[10px] uppercase tracking-[0.15em] text-t-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-0 border-t border-t-border">
              {[
                { mag: '5.2', label: 'Aegean Sea' },
                { mag: '3.8', label: 'Marmara' },
                { mag: '4.1', label: 'Eastern Anatolia' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-3 border-b border-t-border py-3 text-sm last:border-b-0"
                >
                  <span className="font-plex-mono text-xs text-t-accent-alt">M{row.mag}</span>
                  {row.label}
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-t-hover px-3 py-1 font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent">
                Map view
              </span>
              <span className="bg-t-hover px-3 py-1 font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent">
                SOS
              </span>
            </div>
          </div>
        </div>
      </section>

      {DEPREM_SCREENSHOTS.length > 0 && (
        <section
          id="screenshots"
          className="border-b border-t-border"
          aria-labelledby="screenshots-heading"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / Screenshots
            </p>
            <h2
              id="screenshots-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Inside the app
            </h2>
            <p className="mt-4 max-w-xl text-t-text-secondary">
              Click any image to open a lightbox. Use arrow keys to move between shots,
              Escape to close.
            </p>
            <ScreenshotGallery items={DEPREM_SCREENSHOTS} />
          </div>
        </section>
      )}

      <section
        id="features"
        className="border-b border-t-border bg-t-surface"
        aria-labelledby="features-heading"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            / Features
          </p>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            Stay informed. Stay prepared.
          </h2>
          <ul className="mt-12 grid gap-px border border-t-border bg-t-border sm:grid-cols-2 lg:grid-cols-3">
            {DEPREM_FEATURES.map((feature) => (
              <li key={feature.title} className="bg-t-card p-6">
                <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-t-text-secondary">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-t-border" aria-labelledby="how-heading">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            / Workflow
          </p>
          <h2
            id="how-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            How it works
          </h2>
          <ol className="mt-10 max-w-2xl space-y-6">
            {DEPREM_STEPS.map((step, index) => (
              <li key={step} className="flex gap-4 text-t-text-secondary">
                <span className="font-plex-mono text-sm text-t-accent-alt">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="sources"
        className="border-b border-t-border bg-t-surface"
        aria-labelledby="sources-heading"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            / Data
          </p>
          <h2
            id="sources-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            Data sources
          </h2>
          <p className="mt-4 max-w-xl text-t-text-secondary">
            Built with React 19, TypeScript, Vite, Leaflet, and Tailwind — hosted on Netlify.
          </p>
          <ul className="mt-10 grid gap-px border border-t-border bg-t-border sm:grid-cols-2">
            {DEPREM_SOURCES.map((source) => (
              <li key={source.name} className="bg-t-card p-6">
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring text-lg font-semibold tracking-tight text-t-text transition-colors duration-200 hover:text-t-accent"
                >
                  {source.name}
                </a>
                <p className="mt-2 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
                  {source.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="disclaimer"
        className="relative overflow-hidden border-b border-t-border"
        aria-labelledby="disclaimer-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--t-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--t-grid)_1px,transparent_1px)] [background-size:56px_56px]"
          aria-hidden="true"
        />
        <div
          className="section-texture pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            / Disclaimer
          </p>
          <h2
            id="disclaimer-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            Informational use only
          </h2>
          <p className="mt-6 max-w-2xl text-t-text-secondary">
            {DEPREM_TAKIBI.name} aggregates public seismic feeds for awareness. In emergencies,
            follow official channels — <strong className="text-t-text">AFAD</strong> and{' '}
            <strong className="text-t-text">112</strong> — not this app alone.
          </p>
        </div>
      </section>

      <section
        id="open"
        className="border-b border-t-border bg-t-surface"
        aria-labelledby="open-heading"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <div className="border border-t-border bg-t-card p-8 text-center md:p-12">
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / Open
            </p>
            <h2
              id="open-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Ready to monitor?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-t-text-secondary">
              Launch the live PWA at deprem.sinemarka.com, or explore the source on GitHub.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-px">
              <a
                href={DEPREM_TAKIBI.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex bg-t-accent px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover"
              >
                Open live app
              </a>
              <a
                href={DEPREM_TAKIBI.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex border border-t-border bg-t-bg px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-t-hover"
              >
                View repository
              </a>
            </div>
            <p className="mt-6 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
              Support ·{' '}
              <a
                href={`mailto:${DEPREM_TAKIBI.supportEmail}`}
                className="text-t-accent transition-colors duration-200 hover:text-t-accent-alt"
              >
                {DEPREM_TAKIBI.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
