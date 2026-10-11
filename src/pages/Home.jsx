import Hero from '../sections/Hero'
import IntroStrip from '../sections/IntroStrip'
import FeaturedWork from '../sections/FeaturedWork'
import Process from '../sections/Process'
import Marquee from '../components/Marquee'
import CtaBand from '../components/CtaBand'
import { usePageMeta } from '../hooks/usePageMeta'
import { personal } from '../data/personal'

/**
 * Home route ("/").
 *
 * Hero with the studio portrait on the right, short introduction and discipline
 * highlights, featured case-study previews, the working process, the brand
 * marquee and a closing CTA.
 */
export default function Home() {
  usePageMeta({
    title: `${personal.name} — ${personal.profession}`,
    description: `${personal.name} is a ${personal.profession} based in ${personal.location}, creating bold visual identities, engaging interfaces and modern digital experiences.`,
    path: '/',
  })

  return (
    <>
      <Hero />
      <IntroStrip />
      <FeaturedWork />
      <Marquee label="Roles and disciplines" />
      <Process />
      <CtaBand />
    </>
  )
}