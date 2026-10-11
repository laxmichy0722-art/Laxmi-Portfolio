import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import SectionHeading from '../components/SectionHeading'
import { EASE } from '../lib/motion'
import { interests } from '../data/skills'

/**
 * Design interests grid.
 *
 * Six quiet cards describing what the work keeps returning to — used on /about to
 * give the page a personality section between the biography and the timeline.
 */
export default function Interests() {
  const reduce = useReducedMotion()

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="relative scroll-mt-[var(--spacing-nav)] overflow-hidden py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="interests-anchor"
        eyebrow="Design interests"
        title="What the work"
        titleAccent="keeps returning to."
        lead="Recurring themes across the projects — the parts of design I keep coming back to because they decide whether an idea lands."
      />

      <div className="shell mt-12 sm:mt-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest, index) => (
            <motion.li
              key={interest.id}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease: EASE }}
              className="panel card-hover group relative overflow-hidden p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-6 font-display text-[5rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] transition-transform duration-700 group-hover:translate-x-1"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-background">
                <Icon name={interest.icon} size={18} />
              </span>

              <h3 className="relative mt-5 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                {interest.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-secondary-text">
                {interest.body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}