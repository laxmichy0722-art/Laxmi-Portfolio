import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ProjectCard, { FilterBar } from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE, handleAnchorClick } from '../lib/motion'
import { projectCategories, projects } from '../data/projects'

/**
 * Grid span per card, keyed off the `size` hint in src/data/projects.js so the
 * composition stays asymmetric. `all` gives 12 columns to work with.
 */
const SPANS = {
  wide: 'lg:col-span-7',
  tall: 'lg:col-span-5',
  standard: 'lg:col-span-5',
}

export default function Portfolio() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [activeProject, setActiveProject] = useState(null)

  const visible = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  )

  // A project may be filtered out while its modal is open; close it to stay honest.
  const openProject = (project) => setActiveProject(project)
  const modalProject =
    activeProject && visible.some((project) => project.id === activeProject.id)
      ? activeProject
      : null

  return (
    <section aria-labelledby="work-heading" className="relative overflow-hidden py-[var(--spacing-section)]">
      <SectionHeading
        id="work"
        eyebrow="Selected work"
        title="Selected"
        titleAccent="work."
        lead="A mix of brand systems, graphic pieces and websites. Open any project for the full case study."
        aside={
          <div className="panel w-full p-5 sm:p-6">
            <p className="eyebrow mb-3">Currently showing</p>
            <p aria-live="polite" className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-primary-text">
              {visible.length.toString().padStart(2, '0')}{' '}
              <span className="text-muted-text">
                / {projects.length.toString().padStart(2, '0')}
              </span>
            </p>
            <p className="meta mt-2 text-muted-text">
              {filter === 'all'
                ? 'All categories'
                : projectCategories.find((c) => c.id === filter)?.label}
            </p>
          </div>
        }
      />

      <div className="shell mt-12 sm:mt-16">
        <FilterBar options={projectCategories} value={filter} onChange={setFilter} idPrefix="work-filter" />

        <motion.ul layout={!reduce} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.li
                key={project.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                className={`sm:col-span-1 ${SPANS[project.size] ?? SPANS.standard} ${
                  // Break the rhythm: every third card starts a fresh row.
                  index > 0 && index % 3 === 0 ? 'lg:col-start-1' : ''
                }`}
              >
                <ProjectCard project={project} onOpen={openProject} index={index} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 ? (
          <p className="panel mt-10 p-8 text-center text-sm text-secondary-text">
            No projects in this category yet — more work is being added.
          </p>
        ) : null}

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col items-start gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg body-lg">
              The full graphic design archive lives in the gallery below — posters, brand studies
              and type experiments.
            </p>
            <a
              href="#gallery"
              onClick={(event) => {
                event.preventDefault()
                handleAnchorClick('gallery', -8)
              }}
              className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-primary-text"
              data-cursor="link"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                <Icon name="ArrowRight" size={16} />
              </span>
              <span className="link-underline">Open the gallery</span>
            </a>
          </div>
        </Reveal>
      </div>

      {modalProject ? (
        <ProjectModal
          project={modalProject}
          projects={visible}
          onSelect={openProject}
          onClose={() => setActiveProject(null)}
        />
      ) : null}
    </section>
  )
}