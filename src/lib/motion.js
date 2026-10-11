/** Shared Framer Motion variants + scroll helpers. */

/** Consistent easing used across the site. */
export const EASE = [0.16, 1, 0.3, 1]
export const EASE_SOFT = [0.25, 0.46, 0.45, 0.94]

/** Standard "scroll into view" viewport config. */
export const viewportOnce = { once: true, amount: 0.25, margin: '0px 0px -10% 0px' }
export const viewportEarly = { once: true, amount: 0.1, margin: '0px 0px -5% 0px' }

/** Fade + rise reveal for a single block. */
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
}

/** Masked line-by-line display type reveal (parent + per-line child). */
export const maskLines = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.1 } },
}

export const maskLine = {
  hidden: { y: '108%' },
  show: { y: '0%', transition: { duration: 1, ease: EASE } },
}

/** Staggered container for grids and lists. */
export const stagger = (staggerChildren = 0.07, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Gentle continuous float, for decorative shapes. */
export const floatLoop = (distance = 14, duration = 8, delay = 0) => ({
  y: [0, -distance, 0],
  transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
})

/** Section header shared props. */
export const sectionHeaderTransition = { duration: 0.8, ease: EASE }

/**
 * Smoothly scrolls to a section by id, accounting for the sticky navbar.
 * Falls back to native jump behaviour when reduced motion is requested.
 */
export function scrollToSection(id, { offset = 0 } = {}) {
  const el = document.getElementById(id)
  if (!el) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const navHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--spacing-nav'),
  ) || 72

  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - offset + 1

  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

/**
 * Makes an in-page link scroll smoothly without adding history noise.
 * @param {string} id
 */
export function handleAnchorClick(id, offset = 0) {
  scrollToSection(id, { offset })
  window.history.replaceState(null, '', `#${id}`)
}
