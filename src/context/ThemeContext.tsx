import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'light' | 'dark' | 'rose'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const STORAGE_KEY = 'sinemarka-theme'
const THEMES: Theme[] = ['rose', 'light', 'dark']

const THEME_COLORS: Record<Theme, string> = {
  light: '#f4f4f4',
  dark: '#161616',
  rose: '#303952',
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'rose'
  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
  if (stored && THEMES.includes(stored)) return stored
  return 'rose'
}

function applyThemeColor(theme: Theme) {
  const color = THEME_COLORS[theme]
  let meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'theme-color')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', color)

  let apple = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')
  if (!apple) {
    apple = document.createElement('meta')
    apple.setAttribute('name', 'apple-mobile-web-app-status-bar-style')
    document.head.appendChild(apple)
  }
  apple.setAttribute('content', theme === 'light' ? 'default' : 'black-translucent')
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.remove('dark', 'rose')
  if (theme === 'dark') root.classList.add('dark')
  if (theme === 'rose') root.classList.add('rose')
  applyThemeColor(theme)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const index = THEMES.indexOf(prev)
      return THEMES[(index + 1) % THEMES.length]
    })
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
