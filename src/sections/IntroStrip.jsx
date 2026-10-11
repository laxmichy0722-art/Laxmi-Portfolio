import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { disciplineHighlights } from '../data/skills'
import { personal } from '../data/personal'

/**
 * Home page introduction strip.
 *
 * Short professional statement plus the compact discipline highlights, and quick
 * routes to the About, Services, Journey and Contact pages.
 */
export default function IntroStrip() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="relative scroll-mt-[var(--spacing-nav)] overflow-hidden py-[var(--spacing-section)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_55%)]"
      />

      <SectionHeading
        id="intro-anchor"
        eyebrow="Introduction"
        title="Design that"
        titleAccent="communicates."
        lead="I combine graphic design, branding, UI/UX and web development to create visual experiences that are both expressive and functional."
        aside={
          <div className="panel w-full p-5 sm:p-6">
            <p className="eyebrow mb-4">Quick links</p>
            <ul className="space-y-1">
              {[
                { to: '/about', label: 'About me', icon: 'User' },
                { to: '/services', label: 'Services', icon: 'Layers3' },
                { to: '/work', label: 'Work', icon: 'Grid2x2' },
                { to: '/journey', label: 'Journey', icon: 'Milestone' },
                { to: '/contact', label: 'Contact', icon: 'Mail' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group flex items-center justify-between gap-4 rounded-[var(--radius-sm)] px-3 py-3 transition-colors duration-300 hover:bg-surface"
                    data-cursor="link"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-primary-text">
                      <Icon name={item.icon} size={15} className="text-accent" />
                      {item.label}
                    </span>
                    <Icon
                      name="ArrowUpRight"
                      size={15}
                      className="text-muted-text transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <div className="shell mt-14 sm:mt-16">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 lg:gap-x-8">
          <Reveal delay={0.05} className="col-span-12 lg:col-span-7">
            <p className="font-display text-[clamp(1.35rem,2.8vw,2rem)] font-bold leading-[1.2] tracking-[-0.025em] text-primary-text">
              I&rsquo;m {personal.name}, a {personal.profession.toLowerCase()} based in{' '}
              {personal.location}.
            </p>
            <div className="body-lg mt-6 max-w-2xl space-y-5">
              <p>
                I design identities, graphic systems, interfaces and websites — starting with
                the message, building a system around it, then refining every alignment, weight
                and colour until the work feels inevitable rather than decorated.
              </p>
              <p>
                Because I design and build, what is designed is exactly what ships. That keeps
                the hand-off honest and the details intact.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="col-span-12 lg:col-span-5">
            <div className="panel h-full p-6 sm:p-7">
              <p className="eyebrow">Disciplines</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {disciplineHighlights.map((item) => (
                  <li
                    key={item.label}
                    className="group flex items-center gap-3 rounded-[var(--radius-sm)] border border-line bg-surface-alt px-4 py-3 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
                      <Icon name={item.icon} size={15} />
                    </span>
                    <span className="text-sm font-medium text-primary-text">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}