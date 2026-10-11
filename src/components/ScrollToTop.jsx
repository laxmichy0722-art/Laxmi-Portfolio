import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon'
import { EASE, scrollToSection } from '../lib/motion'

/**
 * Page scroll behaviours:
 *  1. Resolves a `#hash` on first load (and on back/forward navigation) to the
 *     matching section, offset for the sticky navbar.
 *  2. Reveals a "back to top" control once the reader is deep in the page.
 *
 * Rendered once, near the end of the document tree.
 */
export default function ScrollManager({ targetIds = [] }) {
  const reduce = useReducedMotion()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    if (targetIds.length === 0) return undefined

    const applyHash = () => {
      const id = window.location.hash.replace('#', '')
      if (!id) return
      // Defer so layout has settled before measuring scroll position.
      requestAnimationFrame(() => scrollToSection(id, { offset: 8 }))
    }

    if (window.location.hash) {
      const timer = window.setTimeout(applyHash, 120)
      return () => window.clearTimeout(timer)
    }

    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [targetIds])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setShowTop(window.scrollY > window.innerHeight * 1.6)
        frame = 0
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const toTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [reduce])

  return (
    <AnimatePresence>
      {showTop ? (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          data-cursor="link"
          className="icon-btn fixed bottom-5 right-5 z-50 shadow-[0_10px_30px_rgba(0,0,0,0.5)] sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
          whileTap={{ scale: 0.94 }}
        >
          <Icon name="ArrowUp" size={18} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}

/** Thin orange progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const reduce = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        update()
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  if (reduce) return null

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-accent"
        style={{ scaleX: progress }}
        transition={{ duration: 0.1 }}
      />
    </div>
  )
}