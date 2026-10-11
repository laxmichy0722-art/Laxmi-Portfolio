import { forwardRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EASE } from '../lib/motion'

/**
 * Primary action button with a wipe-fill hover and optional magnetic pull.
 *
 * @param {object} props
 * @param {'primary'|'ghost'|'quiet'} [props.variant]
 * @param {'button'|'submit'|'reset'} [props.type]
 * @param {boolean} [props.magnetic] subtle attraction toward the cursor
 * @param {boolean} [props.disabled]
 * @param {React.ReactNode} props.children
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    type = 'button',
    magnetic = false,
    disabled = false,
    className = '',
    children,
    onPointerMove,
    onPointerLeave,
    style,
    ...rest
  },
  ref,
) {
  const reduce = useReducedMotion()
  const canMagnet = magnetic && !reduce && !disabled

  const handlePointerMove = (event) => {
    if (!canMagnet) return onPointerMove?.(event)
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    event.currentTarget.style.setProperty('--mx', `${x * 0.16}px`)
    event.currentTarget.style.setProperty('--my', `${y * 0.24}px`)
    onPointerMove?.(event)
  }

  const resetPosition = (event) => {
    event.currentTarget.style.setProperty('--mx', '0px')
    event.currentTarget.style.setProperty('--my', '0px')
    onPointerLeave?.(event)
  }

  return (
    <motion.span
      className="inline-flex"
      animate={canMagnet ? { x: 'var(--mx)', y: 'var(--my)' } : { x: 0, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
      style={{ '--mx': '0px', '--my': '0px', ...style }}
    >
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`btn btn-${variant} ${className}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPosition}
        data-cursor="link"
        {...rest}
      >
        {children}
      </button>
    </motion.span>
  )
})

export { EASE }
export default Button

/**
 * Anchor-styled variant of `Button` for in-app navigation — renders a
 * react-router `<Link>` so client-side routing keeps the wipe-fill hover and
 * magnetic pull while staying a real, keyboard-operable link.
 *
 * @param {object} props
 * @param {'primary'|'ghost'|'quiet'} [props.variant]
 * @param {boolean} [props.magnetic]
 * @param {string} props.to router path
 */
export const ButtonLink = forwardRef(function ButtonLink(
  {
    variant = 'primary',
    magnetic = false,
    className = '',
    children,
    to,
    onPointerMove,
    onPointerLeave,
    ...rest
  },
  ref,
) {
  const reduce = useReducedMotion()
  const canMagnet = magnetic && !reduce

  const handlePointerMove = (event) => {
    if (canMagnet) {
      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2
      event.currentTarget.style.setProperty('--mx', `${x * 0.16}px`)
      event.currentTarget.style.setProperty('--my', `${y * 0.24}px`)
    }
    onPointerMove?.(event)
  }

  const resetPosition = (event) => {
    event.currentTarget.style.setProperty('--mx', '0px')
    event.currentTarget.style.setProperty('--my', '0px')
    onPointerLeave?.(event)
  }

  return (
    <motion.span
      className="inline-flex"
      animate={canMagnet ? { x: 'var(--mx)', y: 'var(--my)' } : { x: 0, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
      style={{ '--mx': '0px', '--my': '0px' }}
    >
      <Link
        ref={ref}
        to={to}
        className={`btn btn-${variant} ${className}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPosition}
        data-cursor="link"
        {...rest}
      >
        {children}
      </Link>
    </motion.span>
  )
})
