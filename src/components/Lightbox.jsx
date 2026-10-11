import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Modal from './Modal'
import Icon from './Icon'
import { EASE } from '../lib/motion'

/**
 * Fullscreen gallery lightbox.
 *
 * Escape closes (via Modal), Left/Right and Home/End navigate, the background
 * is scroll-locked and focus is trapped. The image is announced with its title
 * and a live position counter for screen readers.
 *
 * @param {object} props
 * @param {Array} props.items filtered gallery items currently in view
 * @param {number} props.index active index
 * @param {(index: number) => void} props.onIndexChange
 * @param {() => void} props.onClose
 */
export default function Lightbox({ items, index, onIndexChange, onClose }) {
  const reduce = useReducedMotion()
  const item = items[index]

  const next = useCallback(() => {
    if (items.length < 2) return
    onIndexChange((index + 1) % items.length)
  }, [index, items.length, onIndexChange])

  const prev = useCallback(() => {
    if (items.length < 2) return
    onIndexChange((index - 1 + items.length) % items.length)
  }, [index, items.length, onIndexChange])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        next()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        prev()
      } else if (event.key === 'Home') {
        event.preventDefault()
        onIndexChange(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        onIndexChange(items.length - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [next, prev, onIndexChange, items.length])

  if (!item) return null

  return (
    <Modal
      open
      onClose={onClose}
      labelledBy="lightbox-title"
      describedBy="lightbox-counter"
      panelClassName="max-h-[100dvh] w-full max-w-6xl overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface-alt"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-6">
        <div className="min-w-0">
          <h2
            id="lightbox-title"
            className="truncate font-display text-base font-extrabold uppercase tracking-[-0.02em] text-primary-text sm:text-lg"
          >
            {item.title}
          </h2>
          <p id="lightbox-counter" aria-live="polite" className="meta text-muted-text">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            {item.categoryLabel ? ` — ${item.categoryLabel}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="icon-btn shrink-0"
          aria-label="Close image viewer"
          data-cursor="link"
        >
          <Icon name="X" size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center bg-background p-3 sm:p-6">
        <button
          type="button"
          onClick={prev}
          disabled={items.length < 2}
          className="icon-btn absolute left-2 top-1/2 z-10 -translate-y-1/2 sm:left-4"
          aria-label="Previous image"
          data-cursor="link"
        >
          <Icon name="ArrowLeft" size={18} />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={item.id}
            className="flex max-h-full min-h-0 w-full flex-col items-center justify-center gap-4"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.965 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={item.w}
              height={item.h}
              className="max-h-[68vh] w-auto max-w-full rounded-[var(--radius-sm)] border border-line object-contain"
              style={{ aspectRatio: `${item.w} / ${item.h}` }}
            />
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={next}
          disabled={items.length < 2}
          className="icon-btn absolute right-2 top-1/2 z-10 -translate-y-1/2 sm:right-4"
          aria-label="Next image"
          data-cursor="link"
        >
          <Icon name="ArrowRight" size={18} />
        </button>
      </div>

      {/* Filmstrip */}
      {items.length > 1 ? (
        <div className="border-t border-line px-3 py-3 sm:px-5">
          <ul className="flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {items.map((thumb, thumbIndex) => (
              <li key={thumb.id} className="shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => onIndexChange(thumbIndex)}
                  aria-current={thumbIndex === index ? 'true' : undefined}
                  aria-label={`View ${thumb.title}`}
                  className={`relative block h-12 w-12 overflow-hidden rounded-[var(--radius-xs)] border transition-colors duration-300 sm:h-14 sm:w-14 ${
                    thumbIndex === index
                      ? 'border-accent'
                      : 'border-line opacity-55 hover:opacity-100'
                  }`}
                  data-cursor="link"
                >
                  <img
                    src={thumb.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Modal>
  )
}