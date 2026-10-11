import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { ButtonLink } from '../components/Button'
import { getFeaturedProjects, projects } from '../data/projects'

/**
 * Featured work preview for the Home page.
 *
 * Shows the featured case studies and routes visitors to the full archive on
 * /work. Keeps the `featured-work` id so the hero's "scroll to explore" control
 * can target it.
 */
export default function FeaturedWork() {
  const featured = getFeaturedProjects(3)
  const remaining = projects.length - featured.length

  return (
    <section
      id="featured-work"
      aria-labelledby="featured-work-heading"
      className="relative scroll-mt-[var(--spacing-nav)] overflow-hidden py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="featured-work-anchor"
        eyebrow="Featured projects"
        title="Selected"
        titleAccent="work."
        lead="A cross-section of the archive — brand systems, social content, product interfaces and responsive websites. Every project opens as a full case study."
        aside={
          <div className="panel w-full p-5 sm:p-6">
            <p className="eyebrow mb-3">Archive</p>
            <p className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-primary-text">
              {projects.length.toString().padStart(2, '0')}{' '}
              <span className="text-muted-text">case studies</span>
            </p>
            <p className="meta mt-2 text-muted-text">{remaining} more in the full portfolio</p>
            <ButtonLink to="/work" variant="quiet" className="mt-5">
              Open all work
              <Icon name="ArrowRight" size={14} />
            </ButtonLink>
          </div>
        }
      />

      <div className="shell mt-12 sm:mt-16">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featured.map((project, index) => (
            <li key={project.id} className="h-full">
              <ProjectCard project={project} index={index} />
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <ButtonLink to="/work" variant="ghost" magnetic>
            Browse the full portfolio
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}