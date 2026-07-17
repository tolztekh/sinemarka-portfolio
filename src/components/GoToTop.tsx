import { useEffect, useState } from 'react'
import { useLocale } from '../context/LocaleContext'

export default function GoToTop() {
  const [visible, setVisible] = useState(false)
  const { m } = useLocale()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={m.a11y.goToTop}
      className={`focus-ring fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center bg-t-accent text-white shadow-lg transition-all duration-200 hover:bg-t-accent-hover ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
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
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  )
}
