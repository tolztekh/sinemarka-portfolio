import { Link } from 'react-router-dom'
import ScreenshotGallery from '../components/ScreenshotGallery'
import {
  BOOKMARK_FEATURES,
  BOOKMARK_SCREENSHOTS,
  BOOKMARK_STEPS,
  BOOKMARK_TOOLKIT,
} from '../data/bookmarkToolkit'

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

export default function BookmarkToolkitPage() {
  return (
    <main id="main">
      <section
        className="relative overflow-hidden border-b border-t-border"
        aria-labelledby="toolkit-heading"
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
            src={BOOKMARK_TOOLKIT.banner}
            alt={`${BOOKMARK_TOOLKIT.name} — clean up bookmarks locally`}
            className="w-full border border-t-border object-cover"
            width={1280}
            height={640}
            fetchPriority="high"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:px-8 md:py-20">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / Browser extension · Local-first
            </p>
            <div className="mt-6 flex items-center gap-4">
              <img
                src={BOOKMARK_TOOLKIT.logo}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-lg border border-t-border bg-white/10 object-contain p-1"
              />
              <div>
                <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent-alt">
                  Chrome & Firefox
                </p>
                <h1
                  id="toolkit-heading"
                  className="text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
                >
                  {BOOKMARK_TOOLKIT.name}
                </h1>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-2xl font-light text-t-text-secondary">
              Clean up years of bookmarks{' '}
              <span className="text-t-accent">without sending data anywhere</span>
            </p>
            <p className="mt-6 max-w-xl text-base text-t-muted md:text-lg">
              Scan thousands of links for broken URLs, redirects, and bot shields. Archive
              dead links for Wayback, organize by folder or domain, and export polished
              reports — all on your device.
            </p>

            <div className="mt-10 flex max-w-3xl flex-nowrap gap-px sm:flex-wrap">
              <a
                href="#install"
                className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 bg-t-accent px-4 py-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover sm:min-w-48 sm:flex-none md:min-w-64"
              >
                Get the extension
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
              <li>Chrome & Firefox</li>
              <li>No account</li>
              <li>No cloud sync</li>
              <li>Open permissions</li>
            </ul>
          </div>

          <div
            className="border border-t-border bg-t-card p-6"
            aria-hidden="true"
          >
            <p className="font-semibold tracking-tight">Bookmark health</p>
            <div className="mt-4 grid grid-cols-2 gap-px border border-t-border bg-t-border sm:grid-cols-4">
              {[
                { label: 'Total', value: '3,974' },
                { label: 'Working', value: '3,102' },
                { label: 'Broken', value: '88' },
                { label: 'Protected', value: '12' },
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
                { status: 'ok', label: 'docs.example.com' },
                { status: 'bad', label: 'old-blog.example.net' },
                { status: 'warn', label: 'shop behind Cloudflare' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-3 border-b border-t-border py-3 text-sm last:border-b-0"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      row.status === 'ok'
                        ? 'bg-green-500'
                        : row.status === 'bad'
                          ? 'bg-red-500'
                          : 'bg-amber-500'
                    }`}
                  />
                  {row.label}
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-t-hover px-3 py-1 font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent">
                Scan folder
              </span>
              <span className="bg-t-hover px-3 py-1 font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent">
                Export HTML
              </span>
            </div>
          </div>
        </div>
      </section>

      {BOOKMARK_SCREENSHOTS.length > 0 && (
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
              Inside the extension
            </h2>
            <p className="mt-4 max-w-xl text-t-text-secondary">
              Click any image to open a lightbox. Use arrow keys to move between shots,
              Escape to close.
            </p>
            <ScreenshotGallery items={BOOKMARK_SCREENSHOTS} />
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
            Everything you need to trust your library again
          </h2>
          <ul className="mt-12 grid gap-px border border-t-border bg-t-border sm:grid-cols-2 lg:grid-cols-3">
            {BOOKMARK_FEATURES.map((feature) => (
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
            {BOOKMARK_STEPS.map((step, index) => (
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
        id="privacy"
        className="relative overflow-hidden border-b border-t-border"
        aria-labelledby="privacy-heading"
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
            / Privacy
          </p>
          <h2
            id="privacy-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            Privacy by design
          </h2>
          <p className="mt-6 max-w-2xl text-t-text-secondary">
            {BOOKMARK_TOOLKIT.name} has <strong className="text-t-text">no backend</strong>, no
            analytics server, and no account system. Bookmark URLs are checked from your browser
            using standard network requests. Scan results live in local extension storage on your
            device.
          </p>
          <ul className="mt-6 max-w-2xl space-y-3 text-t-text-secondary">
            <li>Data never leaves your machine except when you explicitly open or check a URL.</li>
            <li>HTML exports are generated locally — safe to save offline.</li>
            <li>Optional Wayback checks call the Internet Archive only when you ask.</li>
          </ul>
          <Link
            to={BOOKMARK_TOOLKIT.privacyPath}
            className="focus-ring mt-8 inline-flex items-center justify-between gap-4 border border-white bg-white px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white"
          >
            Read the full Privacy Policy
            <ArrowIcon />
          </Link>
        </div>
      </section>

      <section
        id="install"
        className="border-b border-t-border bg-t-surface"
        aria-labelledby="install-heading"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <div className="border border-t-border bg-t-card p-8 text-center md:p-12">
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / Install
            </p>
            <h2
              id="install-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Ready to clean your bookmarks?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-t-text-secondary">
              Available for Chromium browsers and Firefox. Grab it from the store, or follow the
              GitHub repo during development.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {BOOKMARK_TOOLKIT.firefoxUrl ? (
                <a
                  href={BOOKMARK_TOOLKIT.firefoxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring"
                  aria-label="Get the Add-on on Firefox"
                >
                  <span className="firefox-store-badge" />
                </a>
              ) : null}
              {BOOKMARK_TOOLKIT.chromeUrl ? (
                <a
                  href={BOOKMARK_TOOLKIT.chromeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring"
                >
                  <img
                    src="/chrome-webstore.png"
                    alt="Available in the Chrome Web Store"
                    width={172}
                    height={38}
                    className="h-[38px] w-auto object-contain"
                  />
                </a>
              ) : (
                <span
                  className="inline-flex opacity-55"
                  title="Chrome Web Store listing coming soon"
                >
                  <img
                    src="/chrome-webstore.png"
                    alt="Chrome Web Store coming soon"
                    width={172}
                    height={38}
                    className="h-[38px] w-auto object-contain"
                  />
                </span>
              )}
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-px">
              <a
                href={BOOKMARK_TOOLKIT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex bg-t-accent px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover"
              >
                View repository
              </a>
              <Link
                to={BOOKMARK_TOOLKIT.privacyPath}
                className="focus-ring inline-flex border border-t-border bg-t-bg px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-t-hover"
              >
                Privacy Policy
              </Link>
            </div>
            <p className="mt-6 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
              Version {BOOKMARK_TOOLKIT.version} · Local-first, open permissions
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
