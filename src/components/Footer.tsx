import { CONTACT } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer role="contentinfo" className="border-t border-t-border bg-t-bg">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-8">
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
          © {year} Sinemarka. All rights reserved.
        </p>
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
          Built in Istanbul · {CONTACT.email}
        </p>
      </div>
    </footer>
  )
}
