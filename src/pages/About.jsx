import PageHeader, { HeaderMeta } from '../components/PageHeader'
import AboutSection from '../sections/About'
import Interests from '../sections/Interests'
import Skills from '../sections/Skills'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import { personal } from '../data/personal'

/**
 * About route ("/about").
 *
 * Profile photo and biography, design interests, and the learning / development
 * timeline, with a link onward to the full journey page.
 */
export default function About() {
  usePageMeta({
    title: `About — ${personal.name} | ${personal.profession}`,
    description: `${personal.name} is a ${personal.profession} based in ${personal.location}. Biography, design interests, learning journey, skills and tools.`,
    path: '/about',
  })

  return (
    <>
      <PageHeader
        eyebrow="About me"
        current="/about"
        currentLabel="About"
        title={
          <>
            More than
            <br /> just <span className="accent-text">design.</span>
          </>
        }
        lead="A one-person creative practice where design and development sit at the same table — so an idea survives the trip from sketch to screen."
        meta={
          <>
            <HeaderMeta label="Name" value={personal.name} />
            <HeaderMeta label="Role" value={personal.profession} />
            <HeaderMeta label="Location" value={personal.locationShort} />
            <HeaderMeta label="Status" value={personal.availability.label} />
          </>
        }
      />

      <AboutSection />
      <Interests />
      <CtaBand
        eyebrow="Work together"
        title="Need a designer"
        titleAccent="you can build on?"
        lead="I am comfortable owning a project end to end — from the first sketch and type study through to the shipped page."
      />
    </>
  )
}