import { useEffect, useState } from 'react'

/**
 * Matches a media query and stays in sync with viewport changes.
 * @param {string} query e.g. '(min-width: 1024px)'
 * @returns {boolean}
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mql = window.matchMedia(query)
    const onChange = (event) => setMatches(event.matches)

    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/** True on devices without a precise pointer (touch-first). */
export function useIsTouchDevice() {
  return useMediaQuery('(hover: none), (pointer: coarse)')
}

/** True when the viewport is at least `min` pixels wide. */
export function useMinWidth(min) {
  return useMediaQuery(`(min-width: ${min}px)`)
}

export default useMediaQuery
