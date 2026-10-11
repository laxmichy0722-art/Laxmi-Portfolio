import PageHeader, { HeaderMeta } from '../components/PageHeader'
import ServicesCards from '../sections/ServicesCards'
import Process from '../sections/Process'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { ButtonLink } from '../components/Button'
import Icon from '../components/Icon'
import { usePageMeta } from '../hooks/usePageMeta'
import { personal } from '../data/personal'
import { services } from '../data/services'

/**
 * Services route ("/services").
 *
 * Seven service cards — Graphic Design, Logo & Brand Identity, Social Media
 * Design, UI/UX Design, Website Design, Landing Page Design and Web Development
 * — followed by the working process and a closing CTA.
 */
export default function Services() {
  usePageMeta({
    title: `Services — ${personal.name} | Graphic & Web Design`,
    description: `Graphic design, logo and brand identity, social media design, UI/UX design, website design, landing page design and web development by ${personal.name}.`,
    path: '/services',
  })

  return (
    <>
      <PageHeader
        eyebrow="What I do"
        current="/services"
        currentLabel="Services"
        title={
          <>
            Seven ways I can
            <br /> move an idea <span className="accent-text">forward.</span>
          </>
        }
        lead="Every project starts from the same place — the message first, then a system around it. What changes is the discipline the work needs to land in."
        actions={
          <>
            <ButtonLink to="/contact" variant="primary" magnetic>
              Request a project
              <Icon name="ArrowUpRight" size={15} />
            </ButtonLink>
            <ButtonLink to="/work" variant="ghost" magnetic>
              See the work
              <Icon name="Grid2x2" size={15} />
            </ButtonLink>
          </>
        }
        meta={
          <>
            <HeaderMeta label="Services" value={String(services.length).padStart(2, '0')} />
            <HeaderMeta label="Focus" value="Design + build" />
            <HeaderMeta label="Status" value={personal.availability.label} />
          </>
        }
      />

      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative scroll-mt-[var(--spacing-nav)] pb-[var(--spacing-section)]"
      >
        <div className="shell">
          <Reveal type="fade" y={0}>
            <h2 id="services-heading" className="sr-only">
              Services offered
            </h2>
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
              Services
            </p>
            <p className="body-lg mt-6 max-w-2xl">
              Each card lists the scope it covers. Pick the one closest to what you need and I
              will confirm the rest in the brief.
            </p>
          </Reveal>
        </div>

        <div className="shell mt-12 sm:mt-14">
          <ServicesCards />
        </div>
      </section>

      <Process />
      <CtaBand
        eyebrow="Start a project"
        title="Tell me what"
        titleAccent="you need."
        lead="Send a short brief — the goal, the audience and any deadline — and I will reply with an approach, a scope and a timeline."
      />
    </>
  )
}