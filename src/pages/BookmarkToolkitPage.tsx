import { Link } from 'react-router-dom'
import ScreenshotGallery from '../components/ScreenshotGallery'
import { useLocale } from '../context/LocaleContext'
import { BOOKMARK_SCREENSHOTS, BOOKMARK_TOOLKIT } from '../data/bookmarkToolkit'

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
  const { m } = useLocale()
  const screenshots = BOOKMARK_SCREENSHOTS.map((shot, i) => ({
    src: shot.src,
    alt: m.bookmark.screenshots[i]?.alt ?? shot.alt,
    caption: m.bookmark.screenshots[i]?.caption ?? shot.caption,
  }))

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
            alt={m.bookmark.bannerAlt}
            className="w-full border border-t-border object-cover"
            width={1280}
            height={640}
            fetchPriority="high"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:px-8 md:py-20">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              {m.bookmark.eyebrow}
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
                  {m.bookmark.browsers}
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
              {m.bookmark.headline}{' '}
              <span className="text-t-accent">{m.bookmark.headlineAccent}</span>
            </p>
            <p className="mt-6 max-w-xl text-base text-t-muted md:text-lg">
              {m.bookmark.blurb}
            </p>

            <div className="mt-10 flex max-w-3xl flex-nowrap gap-px sm:flex-wrap">
              <a
                href="#install"
                className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 bg-t-accent px-4 py-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover sm:min-w-48 sm:flex-none md:min-w-64"
              >
                {m.bookmark.ctaInstall}
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
              <a
                href="#features"
                className="focus-ring group inline-flex min-w-0 flex-1 items-center justify-between gap-4 border border-white bg-white px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white sm:min-w-48 sm:flex-none md:min-w-64"
              >
                {m.bookmark.ctaFeatures}
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
              {m.bookmark.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div
            className="border border-t-border bg-t-card p-6"
            aria-hidden="true"
          >
            <p className="font-semibold tracking-tight">{m.bookmark.demoTitle}</p>
            <div className="mt-4 grid grid-cols-2 gap-px border border-t-border bg-t-border sm:grid-cols-4">
              {m.bookmark.demoStats.map((stat) => (
                <div key={stat.label} className="bg-t-bg p-3 text-center">
                  <strong className="block text-base text-t-text">{stat.value}</strong>
                  <span className="font-plex-mono text-[10px] uppercase tracking-[0.15em] text-t-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-0 border-t border-t-border">
              {m.bookmark.demoRows.map((row) => (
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
              {m.bookmark.demoChips.map((chip) => (
                <span
                  key={chip}
                  className="bg-t-hover px-3 py-1 font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {screenshots.length > 0 && (
        <section
          id="screenshots"
          className="border-b border-t-border"
          aria-labelledby="screenshots-heading"
        >
          <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              {m.bookmark.screenshotsEyebrow}
            </p>
            <h2
              id="screenshots-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              {m.bookmark.screenshotsTitle}
            </h2>
            <p className="mt-4 max-w-xl text-t-text-secondary">
              {m.bookmark.screenshotsIntro}
            </p>
            <ScreenshotGallery items={screenshots} />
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
            {m.bookmark.featuresEyebrow}
          </p>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            {m.bookmark.featuresTitle}
          </h2>
          <ul className="mt-12 grid gap-px border border-t-border bg-t-border sm:grid-cols-2 lg:grid-cols-3">
            {m.bookmark.features.map((feature) => (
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
            {m.bookmark.howEyebrow}
          </p>
          <h2
            id="how-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            {m.bookmark.howTitle}
          </h2>
          <ol className="mt-10 max-w-2xl space-y-6">
            {m.bookmark.steps.map((step, index) => (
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
            {m.bookmark.privacyEyebrow}
          </p>
          <h2
            id="privacy-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            {m.bookmark.privacyTitle}
          </h2>
          <p className="mt-6 max-w-2xl text-t-text-secondary">
            {BOOKMARK_TOOLKIT.name} {m.bookmark.privacyLead}{' '}
            <strong className="text-t-text">{m.bookmark.privacyStrong}</strong>
            {m.bookmark.privacyRest}
          </p>
          <ul className="mt-6 max-w-2xl space-y-3 text-t-text-secondary">
            {m.bookmark.privacyBullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <Link
            to={BOOKMARK_TOOLKIT.privacyPath}
            className="focus-ring mt-8 inline-flex items-center justify-between gap-4 border border-white bg-white px-4 py-4 text-sm font-medium text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white"
          >
            {m.bookmark.privacyCta}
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
              {m.bookmark.installEyebrow}
            </p>
            <h2
              id="install-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              {m.bookmark.installTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-t-text-secondary">
              {m.bookmark.installBlurb}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {BOOKMARK_TOOLKIT.firefoxUrl ? (
                <a
                  href={BOOKMARK_TOOLKIT.firefoxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring"
                  aria-label={m.a11y.firefoxBadge}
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
                    alt={m.a11y.chromeBadge}
                    width={172}
                    height={38}
                    className="h-[38px] w-auto object-contain"
                  />
                </a>
              ) : (
                <span
                  className="inline-flex opacity-55"
                  title={m.a11y.chromeSoon}
                >
                  <img
                    src="/chrome-webstore.png"
                    alt={m.a11y.chromeSoon}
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
                {m.bookmark.viewRepo}
              </a>
              <Link
                to={BOOKMARK_TOOLKIT.privacyPath}
                className="focus-ring inline-flex border border-t-border bg-t-bg px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-t-hover"
              >
                {m.bookmark.privacyPolicy}
              </Link>
            </div>
            <p className="mt-6 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
              {m.bookmark.versionPrefix} {BOOKMARK_TOOLKIT.version} · {m.bookmark.versionLine}
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
