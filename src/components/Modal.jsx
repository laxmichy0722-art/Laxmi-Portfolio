import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion'
import useFocusTrap from '../hooks/useFocusTrap'
import useLockBodyScroll from '../hooks/useLockBodyScroll'

/**
 * Accessible overlay primitive shared by the mobile menu, project modal and
 * gallery lightbox: portalled, focus-trapped, Escape-closable, scroll-locked,
 * and reduced-motion aware.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {'center'|'fullscreen'} [props.variant]
 * @param {string} [props.labelledBy] id of the element naming this dialog
 * @param {string} [props.describedBy]
 * @param {string} [props.className] classes for the scroll layer
 * @param {string} [props.panelClassName] classes for the dialog panel
 */
export default function Modal({
  open,
  onClose,
  variant = 'center',
  labelledBy,
  describedBy,
  className = '',
  panelClassName = '',
  children,
}) {
  const reduce = useReducedMotion()
  const panelRef = useRef(null)

  useLockBodyScroll(open)
  useFocusTrap(open, panelRef, { onEscape: onClose })

  // Guard against the page behind the overlay scrolling on touch devices.
  useEffect(() => {
    if (!open) return undefined
    const onTouchMove = (event) => {
      if (panelRef.current?.contains(event.target)) return
      event.preventDefault()
    }
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => document.removeEventListener('touchmove', onTouchMove)
  }, [open])

  const isFullscreen = variant === 'fullscreen'

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className={`fixed inset-0 z-[100] flex ${
            isFullscreen ? '' : 'items-center justify-center p-4 sm:p-6 lg:p-10'
          } ${className}`}
        >
          <motion.div
            className="absolute inset-0 bg-background/88 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            className={`relative flex flex-col ${
              isFullscreen ? 'h-full w-full' : 'max-h-[100dvh] w-full max-w-5xl'
            } ${panelClassName}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 18 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
          >
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}