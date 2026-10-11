import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import { EASE } from '../lib/motion'
import { services } from '../data/services'

/**
 * Services grid rendered as premium cards.
 *
 * Seven cards (graphic design, logo & brand identity, social media design,
 * UI/UX design, website design, landing page design and web development). Each
 * card lifts and washes with accent on hover and lists its scope.
 */
export default function ServicesCards({ compact = false }) {
  const reduce = useReducedMotion()

  return (
    <ul
      id="services-grid"
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      {services.map((service, index) => (
        <motion.li
          key={service.id}
          id={`service-${service.id}`}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: (index % 3) * 0.09, ease: EASE }}
          className="group relative h-full"
        >
          <article className="panel card-hover relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-left bg-[linear-gradient(90deg,rgba(255,90,31,0.12),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                <Icon name={service.icon} size={20} />
              </span>
              <span
                aria-hidden="true"
                className="font-display text-[2.75rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.10)] transition-transform duration-700 group-hover:-translate-y-1"
              >
                {service.number}
              </span>
            </div>

            <h3 className="relative mt-6 font-display text-[clamp(1.25rem,2vw,1.5rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.025em] text-primary-text transition-colors duration-300 group-hover:text-accent">
              {service.title}
            </h3>

            <p className="relative mt-3 text-sm leading-relaxed text-secondary-text">
              {service.summary}
            </p>

            {compact ? (
              <span aria-hidden="true" className="relative mt-6 block flex-1" />
            ) : (
              <>
                <span aria-hidden="true" className="relative mt-6 h-px w-full bg-line" />
                <ul className="relative mt-5 flex flex-wrap gap-1.5">
                  {service.details.map((detail) => (
                    <li key={detail} className="chip">
                      {detail}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <p className="meta relative mt-6 flex items-center gap-2 text-muted-text">
              <Icon name="ArrowUpRight" size={13} className="text-accent" />
              Available on request
            </p>
          </article>
        </motion.li>
      ))}
    </ul>
  )
}