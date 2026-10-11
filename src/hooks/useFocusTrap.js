import { useEffect, useRef } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function visibleItems(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE)).filter((el) => {
    if (el.hasAttribute('disabled')) return false
    if (el.getAttribute('aria-hidden') === 'true') return false
    // offsetParent is null for position:fixed elements, so check both.
    const rect = el.getBoundingClientRect()
    return rect.width > 0 || rect.height > 0 || el === document.activeElement
  })
}

/**
 * Traps keyboard focus inside a container while `active` is true, moves focus in
 * on open, and returns focus to the trigger on close. Handles Escape separately
 * through `onEscape` so each overlay can decide what dismissal means.
 *
 * @param {boolean} active
 * @param {import('react').RefObject<HTMLElement>} containerRef
 * @param {{ onEscape?: () => void }} [options]
 */
export function useFocusTrap(active, containerRef, { onEscape } = {}) {
  const escapeRef = useRef(onEscape)

  useEffect(() => {
    escapeRef.current = onEscape
  }, [onEscape])

  useEffect(() => {
    if (!active) return undefined

    const container = containerRef.current
    if (!container) return undefined

    const previous = document.activeElement

    const focusInitial = () => {
      const target =
        container.querySelector('[data-autofocus]') ||
        visibleItems(container)[0] ||
        container
      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1')
      }
      target.focus({ preventScroll: true })
    }

    const raf = requestAnimationFrame(focusInitial)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        escapeRef.current?.()
        return
      }

      if (event.key !== 'Tab') return

      const items = visibleItems(container)
      if (items.length === 0) {
        event.preventDefault()
        return
      }

      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement

      if (event.shiftKey) {
        if (current === first || !container.contains(current)) {
          event.preventDefault()
          last.focus()
        }
      } else if (current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown, true)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKeyDown, true)
      if (previous instanceof HTMLElement && document.contains(previous)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [active, containerRef])
}

export default useFocusTrap