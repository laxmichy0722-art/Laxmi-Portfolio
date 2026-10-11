import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { ButtonLink } from '../components/Button'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import { EASE, viewportOnce } from '../lib/motion'
import { getProjectBySlug, projectCategoryLabels, projects } from '../data/projects'
import { personal } from '../data/personal'

/**
 * Individual project route ("/work/:slug").
 *
 * Cover image, project overview, design goal, my role, design process, final
 * designs / screenshots and previous-next project navigation. Every page states
 * clearly that the project is self-initiated concept work.
 */
export default function ProjectDetail() {
  const { slug } = useParams()
  const reduce = useReducedMotion()
  const project = getProjectBySlug(slug)

  usePageMeta({
    title: project
      ? `${project.title} — ${project.subtitle} | ${personal.name}`
      : `Project not found | ${personal.name}`,
    description: project ? project.description : 'Project not found.',
    path: project ? `/work/${project.slug}` : '/work',
    image: project ? new URL(project.cover, window.location.origin).href : undefined,
  })

  if (!project) return <Navigate to="/work" replace />

  const index = projects.findIndex((entry) => entry.id === project.id)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <article>
        {/* ---------------------------------------------------------- header */}
        <header className="relative overflow-hidden pb-12 pt-[calc(var(--spacing-nav)+2.5rem)] sm:pt-[calc(var(--spacing-nav)+3.5rem)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[12%] top-[-25%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.16),transparent_66%)] blur-3xl"
          />

          <div className="shell relative">
            <Reveal type="fade" y={0}>
              <nav aria-label="Breadcrumb">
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
                  <li>
                    <Link
                      to="/work"
                      className="transition-colors duration-300 hover:text-accent"
                      data-cursor="link"
                    >
                      Work
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <Icon name="ChevronRight" size={12} className="text-muted-text/60" />
                  </li>
                  <li aria-current="page" className="text-accent">
                    {project.title}
                  </li>
                </ol>
              </nav>
            </Reveal>

            <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-8 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-8">
                <Reveal type="fade" y={0}>
                  <p className="eyebrow flex flex-wrap items-center gap-3">
                    <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                    {project.subtitle}
                    {project.concept ? (
                      <span className="rounded-full border border-accent/40 px-2.5 py-1 text-[0.625rem] text-accent">
                        Concept project
                      </span>
                    ) : null}
                  </p>
                </Reveal>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.05, ease: EASE }}
                  className="display mt-6 text-[clamp(2.25rem,6.5vw,4.5rem)]"
                >
                  {project.title}
                </motion.h1>

                <Reveal delay={0.12} className="body-lg mt-7 max-w-2xl">
                  {project.overview}
                </Reveal>

                <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink to="/contact" variant="primary" magnetic>
                    Start a similar project
                    <Icon name="ArrowUpRight" size={15} />
                  </ButtonLink>
                  <ButtonLink to="/work" variant="ghost" magnetic>
                    All work
                    <Icon name="Grid2x2" size={15} />
                  </ButtonLink>
                </Reveal>
              </div>

              {/* Facts */}
              <Reveal delay={0.16} type="right" className="col-span-12 lg:col-span-4">
                <div className="panel p-5 sm:p-6">
                  <p className="eyebrow mb-4">Project details</p>
                  <dl>
                    {[
                      { label: 'Number', value: project.number },
                      { label: 'Year', value: project.year },
                      {
                        label: 'Category',
                        value: project.categories
                          .map((id) => projectCategoryLabels[id] ?? id)
                          .join(', '),
                      },
                      { label: 'Role', value: project.role },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="border-t border-line py-3 first:border-t-0 first:pt-0"
                      >
                        <dt className="meta text-muted-text">{row.label}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-primary-text">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="eyebrow mb-3 mt-6">Tools</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <li key={tool} className="chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </header>

        {/* ------------------------------------------------------ cover art */}
        <div className="shell">
          <Reveal type="fade" y={0}>
            <figure className="mask-media overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface">
              <img
                src={project.gallery[0]}
                alt={`${project.title} — project cover, concept artwork`}
                width="1400"
                height="1050"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>

        {/* ------------------------------------------------- overview + goal */}
        <section className="shell mt-[var(--spacing-section)]">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
            <Reveal delay={0.05} className="col-span-12 lg:col-span-7">
              <p className="eyebrow">Project overview</p>
              <p className="body-lg mt-6">{project.overview}</p>
            </Reveal>

            <Reveal delay={0.12} className="col-span-12 lg:col-span-5">
              <div className="panel h-full p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                  <Icon name="Target" size={18} />
                </span>
                <h2 className="mt-5 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                  Design goal
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                  {project.goal}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------------- my role */}
        <section className="shell mt-16 sm:mt-20">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
            <div className="col-span-12 lg:col-span-4">
              <Reveal type="fade" y={0}>
                <p className="eyebrow">My role</p>
                <h2 className="display mt-5 text-[clamp(1.75rem,4vw,2.5rem)]">
                  What I <span className="accent-text">owned.</span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="col-span-12 lg:col-span-7 lg:col-start-6">
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-line bg-surface-alt px-4 py-3.5 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
                  >
                    <Icon name="Check" size={15} className="mt-0.5 shrink-0 text-accent" />
                    <span className="text-sm leading-relaxed text-secondary-text">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------- design process */}
        <section className="shell mt-[var(--spacing-section)]">
          <div className="border-t border-line pt-14 sm:pt-20">
            <Reveal type="fade" y={0}>
              <p className="eyebrow">Design process</p>
              <h2 className="display mt-5 text-[clamp(1.9rem,4.5vw,3rem)]">
                How the work <span className="accent-text">was built.</span>
              </h2>
            </Reveal>

            <ol className="mt-10 grid gap-5 md:grid-cols-2">
              {project.process.map((step, index) => (
                <motion.li
                  key={step.step}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: EASE }}
                  className="panel card-hover group relative overflow-hidden p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-[3.5rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] transition-transform duration-700 group-hover:-translate-y-1"
                  >
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                    {step.body}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* --------------------------------------------------- final designs */}
        <section className="shell mt-[var(--spacing-section)]">
          <div className="border-t border-line pt-14 sm:pt-20">
            <Reveal type="fade" y={0}>
              <p className="eyebrow">Final designs</p>
              <h2 className="display mt-5 text-[clamp(1.9rem,4.5vw,3rem)]">
                Screens &amp; <span className="accent-text">mockups.</span>
              </h2>
              <p className="body-lg mt-6 max-w-2xl">
                Final concept screens for this study — brand applications, campaign tiles, product
                interfaces and responsive layouts.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-5 lg:grid-cols-2">
              {project.gallery.slice(1).map((image, index) => (
                <motion.li
                  key={image}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: EASE }}
                  className="mask-media overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface"
                >
                  <img
                    src={image}
                    alt={`${project.title} — final design ${index + 2} of ${project.gallery.length}, concept artwork`}
                    width="1400"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                  />
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------- prev / next nav */}
        <nav
          aria-label="Project navigation"
          className="shell mt-[var(--spacing-section)] border-t border-line pt-12"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <ProjectNavLink project={previous} direction="previous" />
            <ProjectNavLink project={next} direction="next" />
          </div>

          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <ButtonLink to="/work" variant="quiet">
              Back to all work
              <Icon name="ArrowRight" size={14} />
            </ButtonLink>
          </Reveal>
        </nav>
      </article>

      <CtaBand
        eyebrow="Like what you see?"
        title="Let’s make"
        titleAccent="the real thing."
        lead="This is a concept study. If you have a live brand or product that needs the same care, tell me about it."
      />
    </>
  )
}

/** Previous / next project card. */
function ProjectNavLink({ project, direction }) {
  const isNext = direction === 'next'

  return (
    <Link
      to={`/work/${project.slug}`}
      className={`panel card-hover group flex items-center gap-4 p-5 sm:p-6 ${
        isNext ? 'sm:flex-row-reverse sm:text-right' : ''
      }`}
      rel={isNext ? 'next' : 'prev'}
      data-cursor="link"
    >
      <span className="mask-media h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-line bg-surface sm:h-24 sm:w-24">
        <img
          src={project.cover}
          alt=""
          width="1400"
          height="1050"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={`eyebrow flex items-center gap-2 text-muted-text ${
            isNext ? 'sm:justify-end' : ''
          }`}
        >
          <Icon name={isNext ? 'ArrowRight' : 'ArrowLeft'} size={13} className="text-accent" />
          {isNext ? 'Next project' : 'Previous project'}
        </span>
        <span className="mt-2 block font-display text-lg font-extrabold uppercase leading-tight tracking-[-0.02em] text-primary-text transition-colors duration-300 group-hover:text-accent sm:text-xl">
          {project.title}
        </span>
        <span className="meta mt-1 block truncate text-muted-text">{project.subtitle}</span>
      </span>
    </Link>
  )
}