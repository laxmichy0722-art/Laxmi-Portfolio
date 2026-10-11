import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE, handleAnchorClick } from '../lib/motion'
import useMediaQuery from '../hooks/useMediaQuery'
import { services } from '../data/services'

/**
 * Supporting artwork per service, drawn from the existing gallery so the file
 * stays editable on its own. Replace or remove freely.
 */
const SERVICE_ART = [
  '/images/gallery/poster-form.svg',
  '/images/gallery/outline-overlap.svg',
  '/images/gallery/swiss-grid.svg',
  '/images/gallery/menu-editorial.svg',
  '/images/gallery/stacked-bars.svg',
]

export default function Services() {
  const reduce = useReducedMotion()
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)')
  const [openId, setOpenId] = useState(services[0]?.id ?? null)

  const handleEnter = (id) => {
    if (canHover) setOpenId(id)
  }

  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-y border-line bg-surface-alt/40 py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="services"
        eyebrow="What I do"
        title="Services"
        titleAccent="built end to end."
        lead="Five connected disciplines. Most projects start in one and finish in another — a logo that becomes a website, an interface that becomes a working build."
      />

      <div className="shell mt-14 sm:mt-20">
        {/* Editorial rows */}
        <ul className="border-t border-line">
          {services.map((service, index) => {
            const isOpen = openId === service.id

            return (
              <motion.li
                key={service.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: Math.min(index, 3) * 0.06, ease: EASE }}
                className="group relative border-b border-line"
                onMouseEnter={() => handleEnter(service.id)}
                onMouseLeave={() => canHover && setOpenId(null)}
              >
                {/* Accent wash */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 origin-left bg-[linear-gradient(90deg,rgba(255,90,31,0.12),transparent_55%)] transition-transform duration-[700ms] [transition-timing-function:var(--ease-out-expo)] ${
                    isOpen ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.id}`}
                    className="relative flex w-full items-start gap-4 py-7 text-left sm:gap-8 sm:py-9"
                    data-cursor="link"
                  >
                    {/* Index + icon */}
                    <span className="flex shrink-0 items-center gap-3 sm:mt-2 sm:gap-4">
                      <span
                        className={`meta transition-colors duration-300 ${
                          isOpen ? 'text-accent' : 'text-muted-text'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border transition-all duration-400 sm:h-12 sm:w-12 ${
                          isOpen
                            ? 'border-accent bg-accent text-background'
                            : 'border-line text-secondary-text group-hover:border-line-strong group-hover:text-primary-text'
                        }`}
                      >
                        <Icon name={service.icon} size={20} />
                      </span>
                    </span>

                    {/* Title + summary */}
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span
                          className={`font-display text-[clamp(1.5rem,4.4vw,2.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] transition-colors duration-300 ${
                            isOpen ? 'text-accent' : 'text-primary-text'
                          }`}
                        >
                          {service.title}
                        </span>
                        <span className="meta hidden text-muted-text sm:inline">
                          /{String(index + 1).padStart(2, '0')}
                        </span>
                      </span>
                      <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-secondary-text sm:text-base">
                        {service.summary}
                      </span>
                    </span>

                    {/* Toggle */}
                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-400 sm:mt-2 ${
                        isOpen
                          ? 'rotate-45 border-accent text-accent'
                          : 'border-line text-muted-text group-hover:border-line-strong group-hover:text-primary-text'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon name="Plus" size={16} />
                    </span>
                  </button>
                </h3>

                {/* Expandable detail panel */}
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      key="panel"
                      initial={reduce ? { height: 'auto', opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { height: 'auto', opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
                      className="relative overflow-hidden"
                    >
                      <div className="grid gap-6 pb-9 pl-0 sm:grid-cols-12 sm:gap-8 sm:pl-[7.5rem]">
                        {/* Capability list */}
                        <ul className="grid gap-x-8 gap-y-3 sm:col-span-7 sm:grid-cols-2">
                          {service.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2.5 text-sm text-secondary-text"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-px w-3 shrink-0 bg-accent"
                              />
                              {detail}
                            </li>
                          ))}
                        </ul>

                        {/* Supporting artwork */}
                        <div className="sm:col-span-5">
                          <div className="mask-media overflow-hidden rounded-[var(--radius-sm)] border border-line">
                            <img
                              src={SERVICE_ART[index % SERVICE_ART.length]}
                              alt={`Graphic study representing ${service.title.toLowerCase()} work`}
                              width="900"
                              height="900"
                              loading="lazy"
                              decoding="async"
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>

        {/* Closing note */}
        <Reveal delay={0.1} className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md body-lg">
            Not sure which one you need? Describe the problem and I&rsquo;ll recommend the
            smallest scope that actually solves it.
          </p>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              handleAnchorClick('contact', -8)
            }}
            className="group inline-flex items-center gap-3 self-start font-mono text-xs uppercase tracking-[0.14em] text-primary-text"
            data-cursor="link"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
              <Icon name="ArrowDown" size={16} />
            </span>
            <span className="link-underline">Start a conversation</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}