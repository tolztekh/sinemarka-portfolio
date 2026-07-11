import { Link } from 'react-router-dom'
import { BOOKMARK_TOOLKIT } from '../data/bookmarkToolkit'

export default function BookmarkToolkitPrivacyPage() {
  return (
    <main id="main" className="border-b border-t-border">
      <div className="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-24">
        <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
          / Legal
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-t-text md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-lg text-t-text-secondary">
          Last updated: {BOOKMARK_TOOLKIT.privacyUpdated} · Applies to{' '}
          <strong className="text-t-text">{BOOKMARK_TOOLKIT.name}</strong> for Chrome and Firefox.
        </p>

        <div className="mt-12 space-y-10 text-t-text-secondary">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Summary</h2>
            <p className="mt-3 leading-relaxed">
              This extension is <strong className="text-t-text">local-first</strong>. It has no
              backend, no accounts, and no analytics. We do not collect, sell, or share your
              personal data. Bookmark and tab data stay on your device unless you explicitly start
              a network action (for example, checking a URL).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Who we are</h2>
            <p className="mt-3 leading-relaxed">
              {BOOKMARK_TOOLKIT.name} is developed by{' '}
              <a
                href="https://sinemarka.com"
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sinemarka
              </a>
              . Support contact:{' '}
              <a
                href="mailto:dev@sinemarka.com"
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
              >
                dev@sinemarka.com
              </a>
              . Product site:{' '}
              <a
                href={`https://dev.sinemarka.com${BOOKMARK_TOOLKIT.path}`}
                className="text-t-accent underline underline-offset-2 hover:text-t-accent-hover"
              >
                https://dev.sinemarka.com{BOOKMARK_TOOLKIT.path}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              Data we do not collect
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>No accounts, sign-in, or identity verification</li>
              <li>No analytics, crash telemetry, or advertising identifiers</li>
              <li>No servers that receive your bookmarks, tabs, or scan results</li>
              <li>No sale or sharing of personal data with third parties</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              Data processed on your device
            </h2>
            <p className="mt-3 leading-relaxed">
              The extension may read and write the following <em>locally</em>:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-t-text">Bookmarks</strong> — to scan, archive, organize,
                rename, move, import, and export
              </li>
              <li>
                <strong className="text-t-text">Open tabs</strong> — titles and URLs when you use
                the Tabs view
              </li>
              <li>
                <strong className="text-t-text">Settings &amp; scan state</strong> — theme,
                language, fonts, timeout, schedule, progress, undo snapshots, and scan history
                stored in the browser’s local extension storage
              </li>
              <li>
                <strong className="text-t-text">Exports</strong> — HTML / Markdown / JSON /
                Netscape files generated in the browser and saved only when you choose to download
                them
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">
              Network activity (user-initiated)
            </h2>
            <p className="mt-3 leading-relaxed">
              Network requests leave your browser only when you take an action that requires them.
              They go <strong className="text-t-text">directly</strong> from your browser to the
              destination — not through Sinemarka servers.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-t-text">URL health checks</strong> — when you scan
                bookmarks or tabs, the extension fetches each URL (typically HEAD/GET) to determine
                status (working, broken, redirected, protected, etc.)
              </li>
              <li>
                <strong className="text-t-text">Wayback Machine</strong> — only when you click to
                check or open an archive.org snapshot
              </li>
              <li>
                <strong className="text-t-text">Optional UI fonts</strong> — Google Fonts may load
                in the extension UI if enabled; exported HTML reports do not require network access
                to view
              </li>
              <li>
                <strong className="text-t-text">Language flags</strong> — flag images may load from
                a public CDN (flagcdn.com) when switching languages
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Permissions</h2>
            <p className="mt-3 leading-relaxed">
              The extension requests only the permissions needed for its single purpose — scanning
              and managing bookmarks/tabs locally:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  bookmarks
                </code>{' '}
                — read and modify your bookmark tree
              </li>
              <li>
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  tabs
                </code>{' '}
                — list open tabs in the Tabs view
              </li>
              <li>
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  storage
                </code>{' '}
                — save settings and local scan data
              </li>
              <li>
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  alarms
                </code>{' '}
                — optional scheduled scans
              </li>
              <li>
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  favicon
                </code>{' '}
                / side panel APIs — UI (browser-dependent)
              </li>
              <li>
                Host access (
                <code className="bg-t-hover px-1.5 py-0.5 font-plex-mono text-sm text-t-text">
                  &lt;all_urls&gt;
                </code>
                ) — to check bookmark/tab URLs from your browser. On Firefox this is optional and
                requested when you start a scan.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Children</h2>
            <p className="mt-3 leading-relaxed">
              The extension is not directed at children under 13 and does not knowingly collect
              children’s personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Changes</h2>
            <p className="mt-3 leading-relaxed">
              If this policy changes, we will update the “Last updated” date on this page. Material
              changes will also be reflected in the extension listing and/or in-app Privacy &amp;
              Security notes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-t-text">Contact</h2>
            <p className="mt-3 leading-relaxed">
              Questions about privacy:{' '}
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
            ← Back to {BOOKMARK_TOOLKIT.name}
          </Link>
        </p>
      </div>
    </main>
  )
}
