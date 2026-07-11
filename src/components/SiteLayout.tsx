import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import GoToTop from './GoToTop'
import Header from './Header'

export default function SiteLayout() {
  return (
    <>
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-t-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <Outlet />
      <Footer />
      <GoToTop />
    </>
  )
}
