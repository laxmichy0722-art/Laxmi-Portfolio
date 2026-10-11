import { useEffect } from 'react'

let lockCount = 0
let savedScrollY = 0

/**
 * Locks page scrolling while an overlay (menu, modal, lightbox) is open.
 * Multiple overlays are reference-counted so closing one never unlocks the page
 * while another is still open.
 *
 * @param {boolean} locked
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return

    const body = document.body

    if (lockCount === 0) {
      savedScrollY = window.scrollY
      const scrollbar = window.innerWidth - document.documentElement.clientWidth
      body.style.position = 'fixed'
      body.style.top = `-${savedScrollY}px`
      body.style.left = '0'
      body.style.right = '0'
      body.style.width = '100%'
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    }
    lockCount += 1

    return () => {
      lockCount -= 1
      if (lockCount === 0) {
        body.style.position = ''
        body.style.top = ''
        body.style.left = ''
        body.style.right = ''
        body.style.width = ''
        body.style.paddingRight = ''
        window.scrollTo(0, savedScrollY)
      }
    }
  }, [locked])
}

export default useLockBodyScroll
