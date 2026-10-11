import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import { ButtonLink } from './Button'
import MobileMenu from './MobileMenu'
import { EASE } from '../lib/motion'
import useLockBodyScroll from '../hooks/useLockBodyScroll'
import useScrolled from '../hooks/useScrolled'
import { navLinks } from '../data/personal'

/**
 * Sticky site header.
 *
 * - Transparent over the hero, then a blurred glass bar once scrolled.
 * - Active link driven by the current route (React Router), so it is correct on
 *   every page rather than only on the single-page version.
 * - Real `<Link>` / `<NavLink>` navigation with prefetch on intent.
 * - Fullscreen animated mobile menu below `lg`, with body scroll lock.
 */
export default function Navbar() {
  const reduce = useReducedMotion()
  const scrolled = useScrolled(24)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useLockBodyScroll(menuOpen)

  // Close the mobile menu if the viewport grows past the breakpoint.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  // Any navigation closes the mobile menu.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled || menuOpen ? 'glass' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell">
          <div
            className={`flex items-center justify-between gap-4 transition-[height] duration-500 ${
              scrolled ? 'h-[3.75rem]' : 'h-[var(--spacing-nav)]'
            }`}
          >
            {/* Wordmark */}
            <Link
              to="/"
              className="group relative z-10 flex items-baseline gap-2 py-2 -my-2"
              aria-label="Laxmi Chaudhary — home"
              data-cursor="link"
            >
              <span className="font-display text-lg font-extrabold uppercase tracking-[-0.03em] text-primary-text transition-colors duration-300 group-hover:text-accent sm:text-xl">
                Laxmi<span className="accent-text">.</span>
              </span>
              <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted-text xl:inline">
                Creative Studio
              </span>
            </Link>

            {/* Desktop links */}
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      prefetch="intent"
                      aria-current={undefined}
                      className={({ isActive }) =>
                        `relative block px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors duration-300 xl:px-4 ${
                          isActive ? 'text-accent' : 'text-secondary-text hover:text-primary-text'
                        }`
                      }
                      data-cursor="link"
                    >
                      {({ isActive }) => (
                        <>
                          {isActive ? (
                            <motion.span
                              layoutId="nav-active-pill"
                              className="absolute inset-0 -z-10 rounded-full border border-line bg-surface/80"
                              transition={
                                reduce
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 420, damping: 34 }
                              }
                              aria-hidden="true"
                            />
                          ) : null}
                          {link.label}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-2.5">
              <ButtonLink
                to="/contact"
                variant="primary"
                className="hidden sm:inline-flex"
                magnetic
              >
                Let&rsquo;s Talk
                <Icon name="ArrowUpRight" size={15} />
              </ButtonLink>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="icon-btn lg:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                data-cursor="link"
              >
                <span className="relative block h-3 w-4" aria-hidden="true">
                  <motion.span
                    className="absolute left-0 top-0 block h-px w-full bg-current"
                    animate={menuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                  />
                  <motion.span
                    className="absolute left-0 top-[5.5px] block h-px w-full bg-current"
                    animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.2 }}
                  />
                  <motion.span
                    className="absolute left-0 top-3 block h-px w-full bg-current"
                    animate={menuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <MobileMenu
            key="mobile-menu"
            open={menuOpen}
            onClose={closeMenu}
            links={navLinks}
            titleId="mobile-navigation"
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}