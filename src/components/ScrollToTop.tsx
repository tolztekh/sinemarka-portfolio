import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Reset window scroll on route changes (React Router keeps position by default). */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Hash targets (e.g. /#tools) are handled by the destination page
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
