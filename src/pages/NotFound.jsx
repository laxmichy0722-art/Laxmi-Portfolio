import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { ButtonLink } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'
import { navLinks } from '../data/personal'

/**
 * 404 route.
 *
 * Any unknown path lands here with the full navigation available, so a typo or an
 * old anchor never dead-ends the site.
 */
export default function NotFound() {
  usePageMeta({
    title: 'Page not found — Laxmi Chaudhary',
    description: 'The page you were looking for does not exist.',
    path: '/404',
  })

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-[var(--spacing-nav)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.16),transparent_66%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />

      <div className="shell relative w-full">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-7">
            <Reveal type="fade" y={0}>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                Error 404
              </p>
            </Reveal>

            <Reveal
              as="h1"
              delay={0.05}
              className="display mt-6 text-[clamp(3rem,12vw,8rem)]"
            >
              Lost<span className="accent-text">.</span>
            </Reveal>

            <Reveal delay={0.12} className="body-lg mt-7 max-w-xl">
              That page does not exist — or it moved. The full set of pages is one click away
              below.
            </Reveal>

            <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-3">
              <ButtonLink to="/" variant="primary" magnetic>
                Back home
                <Icon name="ArrowLeft" size={15} />
              </ButtonLink>
              <ButtonLink to="/work" variant="ghost" magnetic>
                Browse the work
                <Icon name="ArrowRight" size={15} />
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal delay={0.14} type="right" className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="panel p-5 sm:p-6">
              <p className="eyebrow mb-4">All pages</p>
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      to={link.path}
                      className="group flex items-center justify-between gap-4 rounded-[var(--radius-sm)] px-3 py-3 transition-colors duration-300 hover:bg-surface"
                      data-cursor="link"
                    >
                      <span className="text-sm font-medium text-primary-text">{link.label}</span>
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
          </Reveal>
        </div>
      </div>
    </section>
  )
}