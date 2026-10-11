import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE, handleAnchorClick } from '../lib/motion'
import process from '../data/process'

/**
 * Creative process as a horizontal scroll rail.
 *
 * Scrolls natively (trackpad, touch, shift+wheel) and is driven by the two arrow
 * buttons, which keep the rail usable without a pointer. On small screens the rail
 * snaps card by card. There is no drag-to-scroll library — native overflow
 * handles it, which keeps the bundle small and the behaviour predictable.
 */
export default function Process() {
  const reduce = useReducedMotion()
  const railRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [bounds, setBounds] = useState({ start: true, end: false })

  const sync = useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const max = rail.scrollWidth - rail.clientWidth
    const next = max > 4 ? rail.scrollLeft / max : 0
    setProgress(Math.min(1, Math.max(0, next)))
    setBounds({ start: rail.scrollLeft <= 4, end: rail.scrollLeft >= max - 4 })
  }, [])

  useEffect(() => {
    sync()
    const rail = railRef.current
    if (!rail) return undefined

    rail.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync, { passive: true })
    return () => {
      rail.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [sync])

  const step = (direction) => {
    const rail = railRef.current
    if (!rail) return
    const card = rail.querySelector('[data-stage]')
    const amount = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth * 0.8
    rail.scrollBy({ left: amount * direction, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section aria-labelledby="process-heading" className="relative overflow-hidden py-[var(--spacing-section)]">
      <SectionHeading
        id="process"
        eyebrow="Creative process"
        title="Six steps,"
        titleAccent="in order."
        lead="A repeatable structure that keeps the work clear — from the first conversation to the final hand-off."
      />

      <div className="mt-12 sm:mt-16">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          {/* Progress track */}
          <div className="flex min-w-[12rem] flex-1 items-center gap-3" aria-hidden="true">
            <span className="meta shrink-0 text-muted-text">
              {String(Math.round(progress * (process.length - 1)) + 1).padStart(2, '0')}
            </span>
            <span className="relative h-px flex-1 bg-line">
              <motion.span
                className="absolute inset-y-0 left-0 block bg-accent"
                style={{ width: `${progress * 100}%` }}
                transition={{ duration: reduce ? 0 : 0.2 }}
              />
            </span>
            <span className="meta shrink-0 text-muted-text">
              {String(process.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={bounds.start}
              className="icon-btn"
              aria-label="Previous stage"
              data-cursor="link"
            >
              <Icon name="ArrowLeft" size={17} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={bounds.end}
              className="icon-btn"
              aria-label="Next stage"
              data-cursor="link"
            >
              <Icon name="ArrowRight" size={17} />
            </button>
          </div>
        </div>

        {/* Rail */}
        <div
          ref={railRef}
          className="edge-fade mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:px-10 xl:px-14"
          role="region"
          aria-label="Creative process stages — scrollable"
          tabIndex={0}
        >
          {process.map((stage, index) => (
            <motion.article
              key={stage.id}
              data-stage
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: Math.min(index, 3) * 0.06, ease: EASE }}
              className="panel relative w-[80vw] max-w-[22rem] shrink-0 snap-start overflow-hidden p-6 sm:w-[22rem] sm:p-7"
            >
              {/* Oversized number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[6rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]"
              >
                {stage.number}
              </span>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px w-full bg-[linear-gradient(90deg,var(--color-accent),transparent_70%)]"
              />

              <p className="eyebrow text-accent">Stage {stage.number}</p>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-primary-text sm:text-3xl">
                {stage.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-secondary-text">{stage.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {stage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-secondary-text">
                    <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}

          {/* End card */}
          <div className="flex w-[80vw] max-w-[22rem] shrink-0 snap-start flex-col justify-center rounded-[var(--radius-lg)] border border-dashed border-line p-7 text-center sm:w-[22rem]">
            <Icon name="ArrowDown" size={22} className="mx-auto text-accent" />
            <p className="mt-4 font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-primary-text">
              Ready to start?
            </p>
            <p className="mt-2.5 text-sm text-secondary-text">
              Stage one is a conversation about your goals and constraints.
            </p>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                handleAnchorClick('contact', -8)
              }}
              className="btn btn-primary mt-6 self-center"
              data-cursor="link"
            >
              Get in touch
              <Icon name="ArrowUpRight" size={15} />
            </a>
          </div>
        </div>
      </div>

      <Reveal delay={0.05} className="shell mt-4">
        <p className="meta text-muted-text">
          Scroll the rail sideways, or use the arrow buttons. The section is keyboard focusable.
        </p>
      </Reveal>
    </section>
  )
}