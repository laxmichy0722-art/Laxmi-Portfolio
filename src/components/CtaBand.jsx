import Icon from './Icon'
import Reveal from './Reveal'
import { ButtonLink } from './Button'
import { personal } from '../data/personal'

/**
 * Full-width "Let's work together" call to action.
 *
 * Reused at the foot of the Home, Services, Work, Journey and Skills pages so the
 * primary conversion path is identical everywhere.
 */
export default function CtaBand({
  eyebrow = 'Start a project',
  title = 'Let’s work',
  titleAccent = 'together.',
  lead = 'Have a brand, product or website that needs designing? Tell me what you are building and I will reply with an approach and a timeline.',
}) {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden py-[var(--spacing-section)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,90,31,0.13),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]"
      />

      <div className="shell relative">
        <div className="panel relative overflow-hidden p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal type="fade" y={0}>
                <p className="eyebrow flex items-center gap-3">
                  <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                  {eyebrow}
                </p>
              </Reveal>
              <Reveal
                as="h2"
                id="cta-heading"
                delay={0.05}
                className="display mt-6 text-[clamp(2.25rem,6.5vw,4.5rem)]"
              >
                {title} <span className="accent-text">{titleAccent}</span>
              </Reveal>
              <Reveal delay={0.12} className="body-lg mt-6 max-w-xl">
                {lead}
              </Reveal>
            </div>

            <Reveal delay={0.16} type="right" className="lg:col-span-5">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink to="/contact" variant="primary" magnetic>
                  Let&rsquo;s Work Together
                  <Icon name="ArrowUpRight" size={15} />
                </ButtonLink>
                <ButtonLink to="/work" variant="ghost" magnetic>
                  View My Work
                  <Icon name="Grid2x2" size={15} />
                </ButtonLink>
              </div>

              <dl className="mt-8 border-t border-line">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="meta text-muted-text">Email</dt>
                  <dd>
                    <a
                      href={personal.emailHref}
                      className="link-underline text-sm font-medium text-primary-text"
                      data-cursor="link"
                    >
                      {personal.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="meta text-muted-text">Based in</dt>
                  <dd className="text-sm font-medium text-primary-text">{personal.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="meta text-muted-text">Status</dt>
                  <dd className="flex items-center gap-2 text-sm font-medium text-primary-text">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {personal.availability.label}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}