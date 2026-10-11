import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading, { SpecRow } from '../components/SectionHeading'
import { EASE } from '../lib/motion'
import { personal } from '../data/personal'

/** The four practice areas, used as the offset card row. */
const FOCUS_AREAS = [
  {
    number: '01',
    title: 'Brand & print',
    body: 'Identities, posters and printed matter built on clear type and disciplined grids.',
  },
  {
    number: '02',
    title: 'Interface design',
    body: 'Wireframes, prototypes and production-ready UI that stays easy to read and use.',
  },
  {
    number: '03',
    title: 'Web design',
    body: 'Art-directed responsive layouts with a strong sense of composition and rhythm.',
  },
  {
    number: '04',
    title: 'Frontend build',
    body: 'Semantic HTML, modern CSS and JavaScript — designed and implemented end to end.',
  },
]

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="about-heading" className="relative overflow-hidden py-[var(--spacing-section)]">
      {/* Decorative numeral, cropped off the left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-24 hidden select-none lg:block"
      >
        <span className="display text-[22rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.045)]">
          02
        </span>
      </div>

      <SectionHeading
        id="about"
        eyebrow="About the studio"
        title="More than"
        titleAccent="just design."
        lead="A one-person creative practice where design and development sit at the same table — so an idea survives the trip from sketch to screen."
      />

      {/* ------------------------------------------------------- story block */}
      <div className="shell mt-14 sm:mt-20">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
          {/* Portrait / statement */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal type="left" className="relative">
              <div className="mask-media relative overflow-hidden rounded-[var(--radius-lg)] border border-line">
                <img
                  src={personal.portrait}
                  alt={`${personal.name}, ${personal.profession} based in ${personal.location}`}
                  width="1080"
                  height="1084"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-center sm:aspect-[4/4.4]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.78),transparent_50%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="eyebrow text-primary-text">Practice</p>
                  <p className="mt-2 font-display text-xl font-extrabold uppercase leading-tight tracking-[-0.02em] text-primary-text">
                    Graphic · Web · UI/UX
                  </p>
                  <p className="meta mt-1.5 text-secondary-text">Independent creative studio</p>
                </figcaption>
              </div>

              {/* Overlapping accent plate */}
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-3 hidden h-28 w-28 rounded-[var(--radius-md)] border border-accent/40 bg-accent/10 backdrop-blur-sm sm:block lg:-right-6"
              />
            </Reveal>
          </div>

          {/* Copy */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.05}>
              <p className="font-display text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold leading-[1.25] tracking-[-0.02em] text-primary-text">
                I&rsquo;m Laxmi Chaudhary, a creative designer and digital maker based in Imadol,
                Lalitpur.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 space-y-5">
              <p className="body-lg">
                I combine graphic design, branding, UI/UX and web development to create visual
                experiences that are both expressive and functional.
              </p>
              <p className="body-lg">
                I believe great design is not only about how something looks — it is about how
                clearly it communicates, how naturally it works and how people remember it.
              </p>
              <p className="body-lg">
                That means starting with the message, building a system around it, and then
                refining every alignment, weight and colour until the work feels inevitable rather
                than decorated.
              </p>
            </Reveal>

            <Reveal delay={0.16} className="mt-10 grid gap-x-10 sm:grid-cols-2">
              <dl className="border-t border-line">
                <SpecRow label="Location" value={personal.location} icon="MapPin" />
                <SpecRow
                  label="Disciplines"
                  value="Graphic · Web · UI/UX"
                  icon="Shapes"
                />
              </dl>
              <dl className="border-t border-line">
                <SpecRow label="Focus" value="Brand, UI, Responsive web" icon="Target" />
                <SpecRow
                  label="Status"
                  value={personal.availability.label}
                  icon="CircleCheck"
                />
              </dl>
            </Reveal>

            <Reveal delay={0.22} className="mt-10">
              <a
                href={personal.emailHref}
                className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-primary-text"
                data-cursor="link"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                  <Icon name="Mail" size={16} />
                </span>
                <span className="link-underline">{personal.email}</span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* --------------------------------------------------- focus cards */}
        <div className="mt-16 sm:mt-24">
          <Reveal type="fade" y={0}>
            <div className="flex items-center gap-4">
              <h3 className="eyebrow">Where the work happens</h3>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>
          </Reveal>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {FOCUS_AREAS.map((area, index) => (
              <motion.li
                key={area.number}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                className={`panel card-hover group relative overflow-hidden p-6 ${
                  // Deliberate stagger so the row never reads as a flat 4-up grid.
                  index % 2 === 1 ? 'xl:mt-8' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -top-6 font-display text-[5rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] transition-transform duration-700 group-hover:translate-x-1"
                >
                  {area.number}
                </span>

                <p className="eyebrow text-accent">{area.number}</p>
                <h4 className="mt-4 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                  {area.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-secondary-text">{area.body}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}