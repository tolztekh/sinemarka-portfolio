import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { en } from '../i18n/en'
import { tr } from '../i18n/tr'
import type { Locale, Messages } from '../i18n/types'

const STORAGE_KEY = 'sinemarka-locale'
const LOCALES: Locale[] = ['en', 'tr']

const catalogs: Record<Locale, Messages> = { en, tr }

interface LocaleContextValue {
  locale: Locale
  m: Messages
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en'
  const candidates = [
    navigator.language,
    ...(navigator.languages ?? []),
  ]
  for (const lang of candidates) {
    if (lang && lang.toLowerCase().startsWith('tr')) return 'tr'
  }
  return 'en'
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem(STORAGE_KEY) as Locale | null
  // Only honor an explicit user choice — otherwise follow browser/OS language
  if (stored && LOCALES.includes(stored)) return stored
  return detectBrowserLocale()
}

function applyLocale(locale: Locale) {
  document.documentElement.lang = locale === 'tr' ? 'tr' : 'en'
  const meta = catalogs[locale].meta
  document.title = meta.title
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', meta.description)
  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) ogTitle.setAttribute('content', meta.ogTitle)
  const ogDesc = document.querySelector('meta[property="og:description"]')
  if (ogDesc) ogDesc.setAttribute('content', meta.ogDescription)
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    applyLocale(locale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem(STORAGE_KEY, next)
    setLocaleState(next)
  }, [])

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'en' ? 'tr' : 'en'
      localStorage.setItem(STORAGE_KEY, next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      locale,
      m: catalogs[locale],
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}
