import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'

/**
 * Top-of-page header used by every inner page (/about, /work, /skills, …).
 *
 * Gives each route a consistent, premium introduction: breadcrumb, oversized
 * display title, lead paragraph and optional action row, plus the subtle grid and
 * glow background detail shared with the home hero.
 *
 * @param {object} props
 * @param {string} props.eyebrow mono label above the title
 * @param {React.ReactNode} props.title heading content (may include accent text)
 * @param {string} [props.lead]
 * @param {React.ReactNode} [props.actions]
 * @param {React.ReactNode} [props.meta] small right-aligned detail list
 * @param {string} [props.current] route path of the current page (for breadcrumbs)
 * @param {string} [props.currentLabel]
 */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  actions,
  meta,
  current,
  currentLabel,
  headingLevel: Heading = 'h1',
}) {
  return (
    <header className="relative overflow-hidden pb-14 pt-[calc(var(--spacing-nav)+3rem)] sm:pb-20 sm:pt-[calc(var(--spacing-nav)+4.5rem)]">
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[16%] top-[-30%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.18),transparent_66%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />

      <div className="shell relative">
        {/* Breadcrumb */}
        {current ? (
          <Reveal type="fade" y={0}>
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-text">
                <li>
                  <Link
                    to="/"
                    className="transition-colors duration-300 hover:text-accent"
                    data-cursor="link"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <Icon name="ChevronRight" size={12} className="text-muted-text/60" />
                </li>
                <li aria-current="page" className="text-accent">
                  {currentLabel}
                </li>
              </ol>
            </nav>
          </Reveal>
        ) : null}

        <div className="grid grid-cols-12 gap-y-8 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-8">
            <Reveal type="fade" y={0}>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                {eyebrow}
              </p>
            </Reveal>

            <Reveal
              as={Heading}
              delay={0.05}
              className="display mt-6 text-[clamp(2.4rem,7vw,4.75rem)]"
            >
              {title}
            </Reveal>

            {lead ? (
              <Reveal delay={0.12} className="body-lg mt-7 max-w-2xl">
                {lead}
              </Reveal>
            ) : null}

            {actions ? (
              <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center gap-3">
                {actions}
              </Reveal>
            ) : null}
          </div>

          {meta ? (
            <Reveal delay={0.16} type="right" className="col-span-12 flex items-end lg:col-span-4">
              <dl className="w-full">{meta}</dl>
            </Reveal>
          ) : null}
        </div>
      </div>
    </header>
  )
}

/** Compact labelled row used inside `PageHeader`'s meta list. */
export function HeaderMeta({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-line py-3">
      <dt className="meta text-muted-text">{label}</dt>
      <dd className="text-right text-sm font-medium text-primary-text">{value}</dd>
    </div>
  )
}