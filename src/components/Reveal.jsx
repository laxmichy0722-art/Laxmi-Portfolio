import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE, fadeUp, viewportEarly, viewportOnce } from '../lib/motion'

/**
 * Scroll-reveal wrapper. Every animated block on the page goes through here so
 * timing stays consistent and `prefers-reduced-motion` is honoured in one place.
 *
 * @param {object} props
 * @param {'up'|'fade'|'scale'|'left'|'right'} [props.type]
 * @param {number} [props.delay]
 * @param {number} [props.y] custom travel distance for `up`
 */
export default function Reveal({
  children,
  type = 'up',
  delay = 0,
  y = 28,
  duration,
  once = true,
  as = 'div',
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div
  const uid = useId()

  const variants = {
    up: { hidden: { opacity: 0, y: reduce ? 0 : y }, show: { opacity: 1, y: 0 } },
    fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
    scale: { hidden: { opacity: 0, scale: reduce ? 1 : 0.96 }, show: { opacity: 1, scale: 1 } },
    left: { hidden: { opacity: 0, x: reduce ? 0 : -32 }, show: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: reduce ? 0 : 32 }, show: { opacity: 1, x: 0 } },
  }[type]

  const transition = duration ? { duration, ease: EASE } : fadeUp.show.transition

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={once ? viewportOnce : viewportEarly}
      variants={reduce ? undefined : variants}
      transition={{ ...transition, delay }}
      {...(reduce ? { initial: false } : {})}
      {...rest}
    >
      {typeof children === 'function' ? children({ id: uid }) : children}
    </MotionTag>
  )
}

export { fadeUp }
