import PageHeader, { HeaderMeta } from '../components/PageHeader'
import Skills from '../sections/Skills'
import Marquee from '../components/Marquee'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import { personal } from '../data/personal'

/**
 * Skills route ("/skills").
 *
 * Design tools, web stack, development tools and the softer capabilities — no
 * invented proficiency percentages anywhere.
 */
export default function SkillsPage() {
  usePageMeta({
    title: `Skills & Tools — ${personal.name} | Design & Development Stack`,
    description: `The design tools, web stack and development tools ${personal.name} works with — Adobe Photoshop, Illustrator, Figma, HTML, CSS, JavaScript, React and more.`,
    path: '/skills',
  })

  return (
    <>
      <PageHeader
        eyebrow="Skills & tools"
        current="/skills"
        currentLabel="Skills"
        title={
          <>
            The tools, and
            <br /> what I do <span className="accent-text">with them.</span>
          </>
        }
        lead="Software only where it matters — listed as the actual stack rather than as a set of invented skill percentages."
        meta={
          <>
            <HeaderMeta label="Discipline" value="Design + build" />
            <HeaderMeta label="Stack" value="Adobe · Figma · React" />
            <HeaderMeta label="Workflow" value="Concept to shipped page" />
          </>
        }
      />

      <Skills />
      <Marquee label="Stack" />
      <CtaBand
        eyebrow="Work together"
        title="Design it and"
        titleAccent="build it."
        lead="Because design and development sit at the same table here, the hand-off between a comp and a shipped page stays short."
      />
    </>
  )
}