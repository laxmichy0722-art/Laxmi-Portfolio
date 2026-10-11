import { motion, useReducedMotion } from 'framer-motion'
import { marqueeWords } from '../data/personal'

/**
 * Continuous brand marquee. The word list is duplicated and the track is
 * translated by exactly -50%, so the loop is seamless.
 *
 * Only the animated track is hidden from assistive technology; when `label` is
 * supplied the words are also exposed once as static text. With
 * `prefers-reduced-motion` the animation is removed entirely and the words wrap
 * into a readable block.
 *
 * @param {object} props
 * @param {'solid'|'outline'} [props.variant]
 * @param {number} [props.duration] seconds per loop
 * @param {string} [props.separator]
 * @param {boolean} [props.reverse]
 * @param {string} [props.label] accessible description, e.g. "Roles"
 */
export default function Marquee({
  variant = 'solid',
  duration = 38,
  separator = '✦',
  reverse = false,
  label,
  className = '',
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <div className={`border-y border-line bg-surface-alt/40 px-5 py-8 ${className}`}>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {marqueeWords.map((word) => (
            <li
              key={word}
              className="font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-secondary-text sm:text-xl"
            >
              {word}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className={`edge-fade relative overflow-hidden border-y border-line bg-surface-alt/40 py-5 sm:py-7 ${className}`}>
      {/* Accessible equivalent — only rendered once, on the first marquee. */}
      {label ? (
        <p className="sr-only">
          {label}: {marqueeWords.join(', ')}
        </p>
      ) : null}

      <div
        className="marquee-track"
        aria-hidden="true"
        style={{
          animation: `${reverse ? 'marquee-reverse' : 'marquee'} ${duration}s linear infinite`,
        }}
      >
        {[...marqueeWords, ...marqueeWords].map((word, index) => (
          <span key={`${word}-${index}`} className="flex shrink-0 items-center">
            <span
              className={
                variant === 'outline'
                  ? 'px-6 font-display text-[clamp(2rem,5.5vw,4rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] sm:px-9'
                  : 'px-6 font-display text-[clamp(1.75rem,4.5vw,3.5rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-primary-text sm:px-9'
              }
            >
              {word}
            </span>
            <span className="text-accent">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * Thin scrolling ticker used between sections (location / availability).
 * Decorative only — the information it repeats is already in the document.
 */
export function MicroTicker({ items, duration = 30, className = '' }) {
  const reduce = useReducedMotion()
  if (!items?.length) return null

  if (reduce) {
    return <p className={`meta ${className}`}>{items.join(' — ')}</p>
  }

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="meta flex shrink-0 items-center gap-6 whitespace-nowrap px-6"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}