import { CONTACT } from '../data/content'
import { useLocale } from '../context/LocaleContext'

export default function Footer() {
  const year = new Date().getFullYear()
  const { m } = useLocale()

  return (
    <footer role="contentinfo" className="border-t border-t-border bg-t-bg">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-8">
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
          © {year} Sinemarka. {m.chrome.allRights}
        </p>
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-t-muted">
          {m.chrome.builtIn} · {CONTACT.email}
        </p>
      </div>
    </footer>
  )
}
