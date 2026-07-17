import { useLocale } from '../context/LocaleContext'

export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { locale, toggleLocale, m } = useLocale()

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className={`focus-ring inline-flex h-10 min-w-10 items-center justify-center px-2 font-plex-mono text-xs font-medium uppercase tracking-[0.12em] text-t-text transition-colors duration-200 hover:bg-t-hover hover:text-t-accent ${className}`}
      aria-label={`${m.a11y.switchLanguage}: ${m.chrome.languageOther}`}
      title={m.chrome.languageOther}
    >
      {locale === 'en' ? 'TR' : 'EN'}
    </button>
  )
}
