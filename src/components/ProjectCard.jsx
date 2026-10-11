import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import { EASE, viewportOnce } from '../lib/motion'
import { projectCategoryLabels } from '../data/projects'

/**
 * Portfolio card for the asymmetric work grid.
 *
 * The whole card is a single link to the project detail page (`/work/<slug>`), so
 * it is reachable and operable by keyboard as one control while the inner layout
 * stays editorial (number, oversized title, meta row, masked image with a hover
 * "View Project" action).
 *
 * @param {object} props
 * @param {object} props.project entry from src/data/projects.js
 * @param {number} props.index position in the grid, used for stagger
 * @param {string} props.className extra classes for the grid cell
 */
export default function ProjectCard({ project, index = 0, className = '' }) {
  const reduce = useReducedMotion()

  const categories = project.categories.map((id) => projectCategoryLabels[id] ?? id)

  return (
    <motion.article
      className={`h-full ${className}`}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.75, delay: Math.min(index, 3) * 0.07, ease: EASE }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="group/card flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface-alt transition-[border-color,background-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-surface"
        aria-label={`View project: ${project.title}`}
        data-cursor="media"
      >
        {/* Image */}
        <div className="mask-media relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-surface">
          <img
            src={project.cover}
            alt={`Cover artwork for ${project.title} — concept project`}
            width="1400"
            height="1050"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.75),transparent_55%)]"
          />

          {/* Number tag */}
          <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-primary-text/25 bg-background/70 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-primary-text backdrop-blur-sm">
            {project.number}
          </span>

          {project.concept ? (
            <span className="absolute right-4 top-4 rounded-full border border-accent/40 bg-background/70 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
              Concept
            </span>
          ) : null}

          {/* Hover action */}
          <span className="absolute inset-x-4 bottom-4 flex items-center justify-end gap-3">
            <span className="translate-y-2 rounded-full bg-accent px-3.5 py-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-background opacity-0 transition-all duration-400 group-hover/card:translate-y-0 group-hover/card:opacity-100">
              View Project
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-background opacity-0 transition-opacity duration-400 group-hover/card:opacity-100">
              <Icon name="ArrowUpRight" size={18} />
            </span>
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <div className="flex-1">
            <p className="meta mb-2.5 text-muted-text">{project.subtitle}</p>
            <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.875rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-primary-text transition-colors duration-300 group-hover/card:text-accent">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-secondary-text">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-4">
            <ul className="flex flex-wrap gap-1.5">
              {categories.map((label) => (
                <li key={label} className="chip">
                  {label}
                </li>
              ))}
            </ul>
            {project.year ? (
              <span className="meta ml-auto shrink-0 text-muted-text">{project.year}</span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

/** Compact list variant used in side rails. */
export function ProjectListItem({ project, active = false }) {
  return (
    <li>
      <Link
        to={`/work/${project.slug}`}
        aria-current={active ? 'true' : undefined}
        className={`group flex w-full items-center gap-4 rounded-[var(--radius-sm)] border px-4 py-3.5 text-left transition-colors duration-300 ${
          active
            ? 'border-accent/60 bg-accent/10'
            : 'border-line bg-surface-alt hover:border-line-strong hover:bg-surface'
        }`}
        data-cursor="link"
      >
        <span className="meta shrink-0 text-muted-text">{project.number}</span>
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-primary-text">
          {project.title}
        </span>
        <Icon
          name="ArrowUpRight"
          size={15}
          className="shrink-0 text-muted-text transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </Link>
    </li>
  )
}

/** Reusable filter row used by the work grid. */
export function FilterBar({ options, value, onChange, idPrefix = 'filter', className = '' }) {
  return (
    <Reveal type="fade" y={0}>
      <div
        className={`-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 sm:overflow-visible ${className}`}
        role="group"
        aria-label="Filter projects by category"
      >
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {options.map((option) => {
            const isActive = option.id === value
            return (
              <button
                key={option.id}
                type="button"
                id={`${idPrefix}-${option.id}`}
                aria-pressed={isActive}
                onClick={() => onChange(option.id)}
                className="filter-pill"
                data-cursor="link"
              >
                {option.label}
                {isActive ? (
                  <span className="ml-1.5 text-[0.625rem] opacity-60" aria-hidden="true">
                    {'•'}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      </div>
    </Reveal>
  )
}