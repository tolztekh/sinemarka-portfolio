import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
import { NAV_LINKS } from '../data/content'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

function navHref(href: string, pathname: string) {
  if (pathname === '/') return href
  return `/${href}`
}

function useActiveNav(pathname: string, hash: string) {
  const [active, setActive] = useState('#home')

  useEffect(() => {
    if (pathname !== '/') {
      setActive(pathname.startsWith('/tools') ? '#tools' : '')
      return
    }

    if (hash) {
      setActive(hash.startsWith('#') ? hash : `#${hash}`)
    }

    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const visibility = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let bestId = ''
        let bestRatio = 0
        for (const id of sectionIds) {
          const ratio = visibility.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) setActive(`#${bestId}`)
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [pathname, hash])

  return active
}

function navItemClass(isActive: boolean, mobile = false) {
  if (mobile) {
    return [
      'focus-ring block border-b border-t-border px-4 py-4 text-sm font-medium transition-colors duration-200 last:border-b-0',
      isActive
        ? 'border-l-2 border-l-t-accent bg-t-hover pl-[14px] text-t-accent'
        : 'border-l-2 border-l-transparent text-t-text-secondary hover:bg-t-hover hover:text-t-accent',
    ].join(' ')
  }

  return [
    'focus-ring relative inline-flex h-16 items-center px-4 text-sm font-medium transition-colors duration-200',
    isActive
      ? 'bg-t-hover text-t-accent after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-t-accent'
      : 'text-t-text-secondary hover:bg-t-hover hover:text-t-accent',
  ].join(' ')
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const activeHref = useActiveNav(pathname, hash)
  const { m } = useLocale()

  const navLabels: Record<(typeof NAV_LINKS)[number]['href'], string> = {
    '#home': m.nav.home,
    '#about': m.nav.about,
    '#projects': m.nav.projects,
    '#tools': m.nav.tools,
    '#contact': m.nav.contact,
  }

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
          className="focus-ring flex items-center gap-2 text-lg font-bold tracking-tight text-t-text transition-colors duration-200 hover:text-t-accent"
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

        <nav className="hidden items-center md:flex" aria-label={m.a11y.primaryNav}>
          <ul className="flex items-center">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={navHref(link.href, pathname)}
                    className={navItemClass(isActive)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {navLabels[link.href]}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="ml-2 flex items-center gap-1 border-l border-t-border pl-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center text-t-text transition-colors duration-200 hover:bg-t-hover hover:text-t-accent"
            aria-label={menuOpen ? m.a11y.closeMenu : m.a11y.openMenu}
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
          aria-label={m.a11y.mobileNav}
        >
          <ul>
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={navHref(link.href, pathname)}
                    onClick={closeMenu}
                    className={navItemClass(isActive, true)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {navLabels[link.href]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
