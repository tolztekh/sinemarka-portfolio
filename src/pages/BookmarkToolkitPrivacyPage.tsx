import { Link } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
import { BOOKMARK_TOOLKIT } from '../data/bookmarkToolkit'

export default function BookmarkToolkitPrivacyPage() {
  const { m } = useLocale()
  const productUrl = `https://dev.sinemarka.com${BOOKMARK_TOOLKIT.path}`

  return (
    <main id="main" className="border-b border-t-border">
      <div className="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-24">
        <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
          {m.privacy.eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-t-text md:text-5xl">
          {m.privacy.title}
        </h1>
        <p className="mt-4 text-lg text-t-text-secondary">
          {m.privacy.lastUpdatedPrefix} {m.privacy.updated} · {m.privacy.appliesTo}{' '}
          <strong className="text-t-text">{BOOKMARK_TOOLKIT.name}</strong>{' '}
          {m.privacy.forBrowsers}
        </p>

        <div className="mt-12 space-y-10 text-t-text-secondary">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.summaryTitle}
            </h2>
            <p className="mt-3 leading-relaxed">
              {m.privacy.summaryBefore}{' '}
              <strong className="text-t-text">{m.privacy.summaryStrong}</strong>
              {m.privacy.summaryAfter}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.whoTitle}
            </h2>
            <p className="mt-3 leading-relaxed">
              {BOOKMARK_TOOLKIT.name} {m.privacy.whoDevelopedBy}{' '}
              <a
                href="https://sinemarka.com"
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sinemarka
              </a>
              . {m.privacy.whoSupport}{' '}
              <a
                href="mailto:dev@sinemarka.com"
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
              >
                dev@sinemarka.com
              </a>
              . {m.privacy.whoProduct}{' '}
              <a
                href={productUrl}
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
              >
                {productUrl}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.notCollectTitle}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {m.privacy.notCollect.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.localTitle}
            </h2>
            <p className="mt-3 leading-relaxed">{m.privacy.localIntro}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {m.privacy.local.map((item) => (
                <li key={item.label}>
                  <strong className="text-t-text">{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.networkTitle}
            </h2>
            <p className="mt-3 leading-relaxed">
              {m.privacy.networkIntroBefore}{' '}
              <strong className="text-t-text">{m.privacy.networkIntroStrong}</strong>{' '}
              {m.privacy.networkIntroAfter}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {m.privacy.network.map((item) => (
                <li key={item.label}>
                  <strong className="text-t-text">{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.permissionsTitle}
            </h2>
            <p className="mt-3 leading-relaxed">{m.privacy.permissionsIntro}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {m.privacy.permissions.map((item) => (
                <li key={item.code}>
                  <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                    {item.code}
                  </code>{' '}
                  {item.text}
                </li>
              ))}
              <li>
                {m.privacy.hostAccessBefore}
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  &lt;all_urls&gt;
                </code>
                {m.privacy.hostAccessAfter}
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.childrenTitle}
            </h2>
            <p className="mt-3 leading-relaxed">{m.privacy.childrenBody}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.changesTitle}
            </h2>
            <p className="mt-3 leading-relaxed">{m.privacy.changesBody}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              {m.privacy.contactTitle}
            </h2>
            <p className="mt-3 leading-relaxed">
              {m.privacy.contactBody}{' '}
              <a
                href="mailto:dev@sinemarka.com"
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
              >
                dev@sinemarka.com
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12">
          <Link
            to={BOOKMARK_TOOLKIT.path}
            className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-accent transition-colors duration-200 hover:text-t-accent-alt"
          >
            {m.privacy.backTo} {BOOKMARK_TOOLKIT.name}
          </Link>
        </p>
      </div>
    </main>
  )
}
