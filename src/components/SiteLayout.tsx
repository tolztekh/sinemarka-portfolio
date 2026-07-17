import { Outlet, useLocation } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
import { getBreadcrumbs } from '../data/breadcrumbs'
import Breadcrumbs from './Breadcrumbs'
import Footer from './Footer'
import GoToTop from './GoToTop'
import Header from './Header'
import ScrollToTop from './ScrollToTop'

export default function SiteLayout() {
  const { pathname } = useLocation()
  const { m } = useLocale()
  const crumbs = getBreadcrumbs(pathname, m.breadcrumbs)

  return (
    <>
      <ScrollToTop />
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-t-accent focus:px-4 focus:py-2 focus:text-white"
      >
        {m.a11y.skipToContent}
      </a>
      <Header />
      {crumbs ? <Breadcrumbs items={crumbs} /> : null}
      <Outlet />
      <Footer />
      <GoToTop />
    </>
  )
}
