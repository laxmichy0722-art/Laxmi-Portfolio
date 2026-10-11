import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import BrowserMockup from '../components/BrowserMockup'
import Button from '../components/Button'
import Icon from '../components/Icon'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE } from '../lib/motion'
import { projects } from '../data/projects'

/** Only the web-facing projects get a browser mockup. */
const WEB_CATEGORIES = ['web-design', 'web-development']

/**
 * Website showcase. Alternates mockup / copy sides down the page and links into
 * the shared case-study modal, so there is never a dead "read more" button.
 */
export default function WebDesignShowcase() {
  const reduce = useReducedMotion()
  const [activeProject, setActiveProject] = useState(null)

  const webProjects = useMemo(
    () => projects.filter((project) => project.categories.some((c) => WEB_CATEGORIES.includes(c))),
    [],
  )

  return (
    <section aria-labelledby="websites-heading" className="relative overflow-hidden py-[var(--spacing-section)]">
      <SectionHeading
        id="websites"
        eyebrow="Web design showcase"
        title="Built for the"
        titleAccent="browser."
        lead="Responsive layouts designed mobile-first, then expanded to tablet and desktop. Each project below is framed in a browser window with its own preview."
      />

      <div className="shell mt-14 sm:mt-20">
        <ul className="space-y-20 sm:space-y-28 lg:space-y-36">
          {webProjects.map((project, index) => {
            const flip = index % 2 === 1
            const projectNumber = project.number

            return (
              <motion.li
                key={project.id}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="grid grid-cols-12 items-center gap-x-6 gap-y-10 lg:gap-x-8"
              >
                {/* Mockup */}
                <div
                  className={`col-span-12 lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}
                >
                  <Reveal type={flip ? 'right' : 'left'}>
                    <div className="relative">
                      {/* Offset frame */}
                      <div
                        aria-hidden="true"
                        className={`absolute -z-10 h-full w-full rounded-[var(--radius-xl)] border border-line ${
                          flip ? '-left-3 -top-3 lg:-left-5 lg:-top-5' : '-right-3 -bottom-3 lg:-right-5 lg:-bottom-5'
                        }`}
                      />

                      <BrowserMockup
                        src={project.cover}
                        alt={`Website preview of ${project.title} — ${project.description.slice(0, 90)}…`}
                        url={project.url ?? 'localhost/preview'}
                        caption={`Project ${projectNumber} — ${project.subtitle}`}
                      />
                    </div>
                  </Reveal>
                </div>

                {/* Copy */}
                <div
                  className={`col-span-12 lg:col-span-4 ${
                    flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'
                  }`}
                >
                  <Reveal delay={0.1}>
                    <p className="eyebrow flex items-center gap-3">
                      <span className="text-accent">{projectNumber}</span>
                      <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                      <span className="text-muted-text">{project.role}</span>
                    </p>

                    <h3 className="mt-5 font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-primary-text">
                      {project.title}
                    </h3>

                    <p className="body-lg mt-5">{project.description}</p>

                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {(project.tools ?? []).map((tool) => (
                        <li key={tool} className="chip">
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-6">
                      <div>
                        <dt className="eyebrow">Type</dt>
                        <dd className="mt-1.5 text-sm text-primary-text">
                          {project.categories.includes('web-development')
                            ? 'Design + build'
                            : 'Design'}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow">Year</dt>
                        <dd className="mt-1.5 text-sm text-primary-text">{project.year}</dd>
                      </div>
                    </dl>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      {project.url ? (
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
                        <Button
                          variant="ghost"
                          disabled
                          title="Add the live URL for this project in src/data/projects.js"
                        >
                          Live Website
                          <Icon name="ArrowUpRight" size={15} />
                        </Button>
                      )}

                      <Button variant="quiet" onClick={() => setActiveProject(project)}>
                        Case Study
                        <Icon name="ArrowRight" size={15} />
                      </Button>
                    </div>
                  </Reveal>
                </div>
              </motion.li>
            )
          })}
        </ul>

        {webProjects.length === 0 ? (
          <p className="panel p-8 text-center text-sm text-secondary-text">
            Website projects will appear here as they are added.
          </p>
        ) : null}
      </div>

      {activeProject ? (
        <ProjectModal
          project={activeProject}
          projects={webProjects}
          onSelect={setActiveProject}
          onClose={() => setActiveProject(null)}
        />
      ) : null}
    </section>
  )
}