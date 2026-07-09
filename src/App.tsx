import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GoToTop from './components/GoToTop'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Tools from './components/Tools'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-t-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Tools />
        <Contact />
      </main>
      <Footer />
      <GoToTop />
    </>
  )
}
