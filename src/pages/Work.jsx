import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PageHeader, { HeaderMeta } from '../components/PageHeader'
import ProjectCard, { FilterBar } from '../components/ProjectCard'
import GraphicDesignGallery from '../sections/GraphicDesignGallery'
import WebDesignShowcase from '../sections/WebDesignShowcase'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { ButtonLink } from '../components/Button'
import { EASE } from '../lib/motion'
import { usePageMeta } from '../hooks/usePageMeta'
import { projectCategories, projectCategoryLabels, projects } from '../data/projects'
import { personal } from '../data/personal'

/** Grid span per card, keyed off the `size` hint in src/data/projects.js. */
const SPANS = {
  wide: 'lg:col-span-7',
  tall: 'lg:col-span-5',
  standard: 'lg:col-span-5',
}

/**
 * Work route ("/work").
 *
 * Filterable gallery with one tab per discipline. Every card links to its own
 * detail page at /work/<slug>. Below the grid: the graphic design masonry gallery
 * (with lightbox) and the web design browser-mockup showcase. All entries are
 * labelled as concept work.
 */
export default function Work() {
  usePageMeta({
    title: `Work — ${personal.name} | Selected Projects`,
    description: `Selected graphic design, branding, social media, UI/UX and web design projects by ${personal.name}. All case studies are self-initiated concept work.`,
    path: '/work',
  })

  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  )

  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        current="/work"
        currentLabel="Work"
        title={
          <>
            Projects, case
            <br /> studies and <span className="accent-text">concept work.</span>
          </>
        }
        lead="A working archive across every discipline. Each project opens as a full case study with the goal, the process and the finished screens."
        actions={
          <>
            <ButtonLink to="/contact" variant="primary" magnetic>
              Let&rsquo;s Work Together
              <Icon name="ArrowUpRight" size={15} />
            </ButtonLink>
            <ButtonLink to="/services" variant="ghost" magnetic>
              Services
              <Icon name="Layers3" size={15} />
            </ButtonLink>
          </>
        }
        meta={
          <>
            <HeaderMeta label="Projects" value={String(projects.length).padStart(2, '0')} />
            <HeaderMeta
              label="Categories"
              value={String(projectCategories.length - 1).padStart(2, '0')}
            />
            <HeaderMeta label="Type" value="Concept studies" />
          </>
        }
      />

      <section
        id="work"
        aria-labelledby="work-heading"
        className="relative scroll-mt-[var(--spacing-nav)] pb-[var(--spacing-section)]"
      >
        <div className="shell">
          <div className="grid grid-cols-12 gap-y-8 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-7 xl:col-span-6">
              <Reveal type="fade" y={0}>
                <p className="eyebrow flex items-center gap-3">
                  <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                  The archive
                </p>
                <h2 id="work-heading" className="display mt-6 text-[clamp(2rem,5.5vw,3.5rem)]">
                  Filter by <span className="accent-text">discipline.</span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.12} type="right" className="col-span-12 flex items-end lg:col-span-5">
              <div className="panel w-full p-5 sm:p-6">
                <p className="eyebrow mb-3">Currently showing</p>
                <p
                  aria-live="polite"
                  className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-primary-text"
                >
                  {visible.length.toString().padStart(2, '0')}{' '}
                  <span className="text-muted-text">
                    / {projects.length.toString().padStart(2, '0')}
                  </span>
                </p>
                <p className="meta mt-2 text-muted-text">
                  {filter === 'all'
                    ? 'All categories'
                    : (projectCategoryLabels[filter] ?? filter)}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 sm:mt-12">
            <FilterBar
              options={projectCategories}
              value={filter}
              onChange={setFilter}
              idPrefix="work-filter"
            />
          </div>
        </div>

        <div className="shell mt-10">
          <motion.ul
            layout={!reduce}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6"
          >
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
                  <ProjectCard project={project} index={index} />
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
              <p className="body-lg max-w-lg">
                Every project here is a self-initiated concept study — layout, typography and
                colour exploration documented the way a real case study would be.
              </p>
              <ButtonLink to="/contact" variant="quiet">
                Commission a real project
                <Icon name="ArrowRight" size={14} />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <GraphicDesignGallery />
      <WebDesignShowcase />
      <CtaBand />
    </>
  )
}