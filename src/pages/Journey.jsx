import PageHeader, { HeaderMeta } from '../components/PageHeader'
import Journey from '../sections/Journey'
import Marquee from '../components/Marquee'
import Process from '../sections/Process'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import { journey } from '../data/journey'
import { personal } from '../data/personal'

/**
 * Journey route ("/journey").
 *
 * Learning and design-development timeline covering the milestones so far and the
 * goals ahead. Entries live in src/data/journey.js and are editable.
 */
export default function JourneyPage() {
  usePageMeta({
    title: `Journey — ${personal.name} | Design Development Timeline`,
    description: `The learning and design-development timeline of ${personal.name}, from visual design fundamentals through to interface and web design.`,
    path: '/journey',
  })

  return (
    <>
      <PageHeader
        eyebrow="Journey"
        current="/journey"
        currentLabel="Journey"
        title={
          <>
            From fundamentals
            <br /> to <span className="accent-text">shipped work.</span>
          </>
        }
        lead="A running record of how this practice developed — what was learned, what mattered, and what comes next. Entries describe real skill development rather than invented job titles."
        meta={
          <>
            <HeaderMeta label="Stages" value={String(journey.length).padStart(2, '0')} />
            <HeaderMeta label="Focus" value="Design + build" />
            <HeaderMeta label="Currently" value="Building a portfolio" />
          </>
        }
      />

      <Journey />
      <Marquee label="Disciplines" reverse />
      <Process />

      <CtaBand
        eyebrow="Next chapter"
        title="Have work that"
        titleAccent="belongs here?"
        lead="If you have a brand, product or website that needs designing properly, this is the point to start the conversation."
      />
    </>
  )
}