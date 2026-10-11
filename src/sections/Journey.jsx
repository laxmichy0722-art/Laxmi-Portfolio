import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE } from '../lib/motion'
import { journey } from '../data/journey'

/**
 * Professional journey / timeline.
 *
 * `src/data/journey.js` ships as an empty array on purpose — no employment
 * history, awards or years of experience have been invented. This component is
 * built and ready: add entries in the documented shape and they render here
 * automatically, newest first.
 */
export default function Journey() {
  const reduce = useReducedMotion()
  const entries = journey ?? []

  return (
    <section
      aria-labelledby="journey-heading"
      className="relative overflow-hidden border-y border-line bg-surface-alt/40 py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="journey"
        eyebrow="Journey"
        title="The path"
        titleAccent="so far."
        lead="A running record of where this practice has come from and where it is heading."
      />

      <div className="shell mt-14 sm:mt-20">
        {entries.length > 0 ? (
          <ol className="relative">
            {/* Spine */}
            <span
              aria-hidden="true"
              className="absolute left-[0.4375rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-line sm:block"
            />

            {entries.map((entry, index) => (
              <motion.li
                key={entry.id ?? entry.period ?? index}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: Math.min(index, 4) * 0.07, ease: EASE }}
                className="group relative grid gap-4 border-b border-line py-8 last:border-b-0 sm:grid-cols-12 sm:gap-8"
              >
                {/* Marker */}
                <span className="absolute left-0 top-9 hidden sm:block" aria-hidden="true">
                  <span
                    className={`block h-3.5 w-3.5 rounded-full border-2 transition-colors duration-400 ${
                      entry.current
                        ? 'border-accent bg-accent'
                        : 'border-line-strong bg-background group-hover:border-accent'
                    }`}
                  />
                </span>

                {/* Period */}
                <div className="sm:col-span-3 sm:pl-8">
                  <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    <span className="sm:hidden" aria-hidden="true">
                      <Icon name="Circle" size={8} />
                    </span>
                    {entry.period}
                  </p>
                  {entry.current ? (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent">
                      Active
                    </span>
                  ) : null}
                </div>

                {/* Body */}
                <div className="sm:col-span-9">
                  <h3 className="font-display text-[clamp(1.25rem,3vw,1.75rem)] font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                    {entry.title}
                  </h3>
                  {entry.org || entry.location ? (
                    <p className="meta mt-1.5">
                      {[entry.org, entry.location].filter(Boolean).join(' — ')}
                    </p>
                  ) : null}
                  {entry.body ? (
                    <p className="body-lg mt-3.5 max-w-2xl">{entry.body}</p>
                  ) : null}
                  {entry.highlights?.length ? (
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {entry.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-secondary-text"
                        >
                          <Icon name="Check" size={15} className="mt-0.5 shrink-0 text-accent" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </motion.li>
            ))}
          </ol>
        ) : (
          /* Honest empty state — no invented history. */
          <div className="panel relative overflow-hidden p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-dashed border-line"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-line text-accent">
                  <Icon name="Milestone" size={22} />
                </span>
                <h3 className="mt-6 font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-primary-text">
                  This timeline is
                  <br />
                  <span className="accent-text">ready to be filled.</span>
                </h3>
                <p className="body-lg mt-5 max-w-md">
                  No roles, employers or dates have been invented for this portfolio. Entries are
                  added as they become true — edit the data file and this section renders them
                  immediately, in the same editorial style.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[var(--radius-md)] border border-line bg-background/60 p-5 sm:p-6">
                  <p className="eyebrow mb-3">Where entries live</p>
                  <p className="font-mono text-sm text-accent">src/data/journey.js</p>

                  <pre className="mt-4 overflow-x-auto rounded-[var(--radius-xs)] border border-line bg-background p-4 font-mono text-[0.6875rem] leading-relaxed text-secondary-text">
{`export const journey = [
  {
    id: 'example',
    period: '2026 — Present',
    title: 'Role or focus',
    org: 'Studio or organisation',
    location: 'City, Country',
    body: 'What you actually did.',
    highlights: ['Point one'],
    current: true,
  },
]`}
                  </pre>

                  <p className="meta mt-4 flex items-start gap-2 text-muted-text">
                    <Icon name="Info" size={14} className="mt-0.5 shrink-0 text-accent" />
                    Every field is optional except a unique key and a period label.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}