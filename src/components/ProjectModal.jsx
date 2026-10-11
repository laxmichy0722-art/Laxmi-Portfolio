import { useCallback, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Modal from './Modal'
import Icon from './Icon'
import Button from './Button'
import { MockupFrame } from './BrowserMockup'
import { EASE } from '../lib/motion'
import { projectCategoryLabels } from '../data/projects'

/**
 * Case-study overlay for a selected project.
 *
 * Provides the full write-up, scope, technologies and a framed preview, plus
 * previous/next navigation through the project set. Escape closes (handled by
 * Modal), background scroll is locked, and focus is trapped and restored.
 *
 * @param {object} props
 * @param {object|null} props.project
 * @param {object[]} props.projects full list, used for prev/next
 * @param {(project: object) => void} props.onSelect
 * @param {() => void} props.onClose
 */
export default function ProjectModal({ project, projects = [], onSelect, onClose }) {
  const reduce = useReducedMotion()
  const scrollRef = useRef(null)

  const index = project ? projects.findIndex((item) => item.id === project.id) : -1

  const go = useCallback(
    (delta) => {
      if (index < 0 || projects.length === 0) return
      const next = (index + delta + projects.length) % projects.length
      onSelect(projects[next])
    },
    [index, projects, onSelect],
  )

  // Reset the scroll position whenever a different project is shown.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [project?.id])

  if (!project) return null

  const categories = project.categories.map((id) => projectCategoryLabels[id] ?? id)
  const hasLiveSite = Boolean(project.url)

  const meta = [
    { label: 'Year', value: project.year },
    { label: 'Role', value: project.role },
  ].filter((row) => row.value)

  return (
    <Modal
      open
      onClose={onClose}
      labelledBy="project-modal-title"
      panelClassName="panel max-h-[100dvh] overflow-hidden rounded-[var(--radius-lg)] bg-surface-alt"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="text-accent">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate">Case study</span>
          </p>
          <h2
            id="project-modal-title"
            className="mt-2 font-display text-[clamp(1.35rem,4vw,2.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-primary-text"
          >
            {project.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="icon-btn shrink-0"
          aria-label="Close case study"
          data-cursor="link"
        >
          <Icon name="X" size={18} />
        </button>
      </div>

      {/* Scrollable body */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-8"
      >
        <MockupFrame
          src={project.cover}
          alt={`Website preview of ${project.title}`}
          className="mb-7"
        />

        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="eyebrow mb-3">Overview</h3>
            <p className="body-lg">{project.description}</p>

            {project.caseStudy ? (
              <>
                <h3 className="eyebrow mb-3 mt-7">The thinking</h3>
                <p className="body-lg">{project.caseStudy}</p>
              </>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            {meta.length ? (
              <div className="mb-7">
                <h3 className="eyebrow mb-3">Details</h3>
                <dl className="border-t border-line">
                  {meta.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:justify-between sm:gap-6"
                    >
                      <dt className="eyebrow">{row.label}</dt>
                      <dd className="meta text-primary-text sm:text-right">{row.value}</dd>
                    </div>
                  ))}
                  <div className="flex flex-col gap-2 border-b border-line py-3 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="eyebrow">Categories</dt>
                    <dd className="flex flex-wrap gap-1.5 sm:justify-end">
                      {categories.map((label) => (
                        <span key={label} className="chip">
                          {label}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : null}

            {project.deliverables?.length ? (
              <div className="mb-7">
                <h3 className="eyebrow mb-3">Scope</h3>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-secondary-text">
                      <Icon
                        name="Check"
                        size={15}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.tools?.length ? (
              <div>
                <h3 className="eyebrow mb-3">Tools used</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tools.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="icon-btn"
            aria-label="Previous project"
            data-cursor="link"
          >
            <Icon name="ArrowLeft" size={17} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="icon-btn"
            aria-label="Next project"
            data-cursor="link"
          >
            <Icon name="ArrowRight" size={17} />
          </button>
          <span className="meta ml-1 hidden text-muted-text sm:inline">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        {hasLiveSite ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            data-cursor="link"
          >
            Live Website
            <Icon name="ArrowUpRight" size={15} />
          </a>
        ) : (
          <Button variant="quiet" disabled title="Add the live URL in src/data/projects.js">
            Live site link coming soon
          </Button>
        )}
      </div>

      {/* Keyboard hint (desktop only, purely informational) */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 0.5, duration: 0.5, ease: EASE }}
        className="meta hidden border-t border-line px-5 py-2.5 text-muted-text lg:block"
      >
        Press <kbd className="text-primary-text">Esc</kbd> to close
      </motion.p>
    </Modal>
  )
}