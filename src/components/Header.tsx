import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../data/content'
import ThemeToggle from './ThemeToggle'

function navHref(href: string, pathname: string) {
  if (pathname === '/') return href
  return `/${href}`
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!menuOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      role="banner"
      className="sticky top-0 z-50 h-16 border-b border-t-border bg-t-bg/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
        <Link
          to="/"
          className="focus-ring flex items-center gap-2 text-lg font-bold tracking-tight text-t-text"
          onClick={closeMenu}
        >
          <img
            src="/logo.png"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
          Sinemarka
        </Link>

        <nav className="hidden items-center md:flex" aria-label="Primary navigation">
          <ul className="flex items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={navHref(link.href, pathname)}
                  className="focus-ring inline-flex h-16 items-center px-4 text-sm font-medium text-t-text-secondary transition-colors duration-200 hover:bg-t-hover hover:text-t-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-2 border-l border-t-border pl-2">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center text-t-text transition-colors duration-200 hover:bg-t-hover"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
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
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-t-border bg-t-surface md:hidden"
          aria-label="Mobile navigation"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={navHref(link.href, pathname)}
                  onClick={closeMenu}
                  className="focus-ring block border-b border-t-border px-4 py-4 text-sm font-medium text-t-text-secondary transition-colors duration-200 hover:bg-t-hover hover:text-t-text last:border-b-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
