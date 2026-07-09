import { CONTACT } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      className="border-t border-carbon-gray-20 bg-carbon-gray-10 dark:border-carbon-gray-100-2 dark:bg-carbon-gray-100"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-8">
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
          © {year} Sinemarka. All rights reserved.
        </p>
        <p className="font-plex-mono text-xs uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
          Built in Istanbul · {CONTACT.email}
        </p>
      </div>
    </footer>
  )
}
