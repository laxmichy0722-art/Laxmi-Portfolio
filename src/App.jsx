import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import ScrollManager, { ScrollProgress } from './components/ScrollToTop'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Work from './pages/Work'
import ProjectDetail from './pages/ProjectDetail'
import Skills from './pages/Skills'
import Journey from './pages/Journey'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

import Footer from './sections/Footer'

import { personal } from './data/personal'

/** Full-screen curtain shown for the first paint only, then unmounted. */
function PageLoader({ done }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[200] flex items-end justify-between bg-background px-5 pb-10 transition-[opacity,visibility] duration-700 sm:px-8 ${
        done ? 'invisible opacity-0' : 'visible opacity-100'
      }`}
      aria-hidden="true"
    >
      <span className="display text-[clamp(2rem,7vw,4rem)] text-primary-text">
        Laxmi<span className="accent-text">.</span>
      </span>
      <span className="meta text-muted-text">Loading studio</span>
      <span
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)]"
        style={{ transform: done ? 'scaleX(1)' : 'scaleX(0.1)' }}
      />
    </div>
  )
}

/**
 * Resets scroll on route change.
 *
 * New routes always start at the top; a `#hash` in the new URL is left to the
 * hash handler in `ScrollManager` so deep links to an in-page anchor still land
 * in the right place.
 */
function RouteScrollReset() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

/**
 * Moves focus to the main landmark on route change so keyboard and screen-reader
 * users are not left at the top of the previous page's DOM position.
 */
function RouteFocus() {
  const { pathname } = useLocation()

  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return
    main.setAttribute('tabindex', '-1')
    main.focus({ preventScroll: true })
  }, [pathname])

  return null
}

/** Routes + shared chrome. */
function AppShell() {
  const [booted, setBooted] = useState(false)
  const [curtainMounted, setCurtainMounted] = useState(true)

  // Hold the curtain for a beat, fade it out, then remove it from the DOM so no
  // full-screen element can ever intercept interaction.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const boot = window.setTimeout(() => setBooted(true), reduce ? 0 : 420)
    const unmount = window.setTimeout(() => setCurtainMounted(false), reduce ? 0 : 1200)
    return () => {
      window.clearTimeout(boot)
      window.clearTimeout(unmount)
    }
  }, [])

  return (
    <>
      {curtainMounted ? <PageLoader done={booted} /> : null}

      <a href="#main" className="sr-only-focusable btn btn-primary fixed left-4 top-4 z-[300]">
        Skip to content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main" className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <ScrollManager />
      <RouteScrollReset />
      <RouteFocus />

      {/* Screen-reader context for the whole document. */}
      <p className="sr-only">
        Portfolio website for {personal.name}, {personal.profession} based in {personal.location}.
        Tagline: {personal.tagline}
      </p>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}