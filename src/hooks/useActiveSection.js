import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view, for the active nav indicator.
 * Uses a band across the upper-middle of the viewport so the highlighted item
 * matches what the reader is actually looking at.
 *
 * @param {string[]} ids section ids in document order
 * @returns {string} active id
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null)

    if (elements.length === 0) return

    const visible = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio)
          } else {
            visible.delete(entry.target.id)
          }
        })

        if (visible.size === 0) return

        // Pick the most visible section; break ties with document order.
        let bestId = null
        let bestRatio = -1
        ids.forEach((id) => {
          const ratio = visible.get(id)
          if (typeof ratio === 'number' && ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        })

        if (bestId && bestId !== active) setActive(bestId)
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // `active` intentionally omitted: re-subscribing on every change would thrash.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids])

  return active
}

export default useActiveSection
