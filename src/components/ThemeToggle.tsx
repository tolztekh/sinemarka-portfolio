import { useLocale } from '../context/LocaleContext'
import { useTheme } from '../context/ThemeContext'

interface ThemeToggleProps {
  className?: string
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const { m } = useLocale()

  const labels = {
    light: m.a11y.switchToDark,
    dark: m.a11y.switchToRose,
    rose: m.a11y.switchToLight,
  } as const

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`focus-ring inline-flex h-10 w-10 items-center justify-center text-t-text transition-colors duration-200 hover:bg-t-hover ${className}`}
      aria-label={labels[theme]}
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
        className="transition-transform duration-200"
        aria-hidden="true"
      >
        {theme === 'light' && (
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
        {theme === 'dark' && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </>
        )}
        {theme === 'rose' && (
          <>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </>
        )}
      </svg>
    </button>
  )
}
