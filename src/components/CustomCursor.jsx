import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * Desktop-only custom cursor: a trailing outer ring plus a solid inner dot.
 * The ring lags slightly behind the pointer for a magnetic feel, expands over
 * interactive elements, and inverts to white with a label over media.
 *
 * Deliberately disabled on touch / coarse-pointer devices, and whenever the user
 * prefers reduced motion. Native cursor behaviour is never hidden, so usability
 * is unaffected if this fails to initialise.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [variant, setVariant] = useState('default') // default | link | media | text

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.55 })
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.55 })

  // Only enable on devices with a real, fine pointer.
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const wide = window.matchMedia('(min-width: 1024px)')
    const sync = () => setEnabled(fine.matches && wide.matches)
    sync()
    fine.addEventListener('change', sync)
    wide.addEventListener('change', sync)
    return () => {
      fine.removeEventListener('change', sync)
      wide.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const move = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)

      const target = event.target instanceof Element ? event.target : null
      if (!target) {
        setVariant('default')
        return
      }
      if (target.closest('[data-cursor="media"]')) setVariant('media')
      else if (target.closest('a, button, [role="button"], input, select, textarea, [data-cursor="link"]')) setVariant('link')
      else if (target.closest('[data-cursor="text"]')) setVariant('text')
      else setVariant('default')
    }

    const onLeave = () => setVariant('default')

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (reduce || !enabled) return null

  const ringSize = {
    default: 34,
    link: 58,
    media: 84,
    text: 26,
  }[variant]

  const dotOpacity = variant === 'media' || variant === 'text' ? 0 : 1

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block" aria-hidden="true">
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-primary-text/60 mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          backgroundColor: variant === 'link' ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0)',
          borderColor: variant === 'link' ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.6)',
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        {variant === 'media' ? (
          <span className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-background">
            View
          </span>
        ) : null}
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: dotOpacity, scale: variant === 'link' ? 0 : 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}