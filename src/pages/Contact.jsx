import PageHeader, { HeaderMeta } from '../components/PageHeader'
import Contact from '../sections/Contact'
import Marquee from '../components/Marquee'
import { usePageMeta } from '../hooks/usePageMeta'
import { personal } from '../data/personal'

/**
 * Contact route ("/contact").
 *
 * Professional contact section — direct email, phone, location, the enquiry form
 * with validation, error and success states, and the availability status.
 */
export default function ContactPage() {
  usePageMeta({
    title: `Contact — ${personal.name} | Graphic & Web Designer`,
    description: `Contact ${personal.name}, a ${personal.profession} based in ${personal.location}. Start a graphic design, branding, UI/UX or website project.`,
    path: '/contact',
    image: new URL(personal.portrait, window.location.origin).href,
  })

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        current="/contact"
        currentLabel="Contact"
        title={
          <>
            Let&rsquo;s create
            <br /> something great <span className="accent-text">together.</span>
          </>
        }
        lead="Send a short brief — the goal, the audience and any deadline — and I will reply with an approach, a scope and a timeline."
        meta={
          <>
            <HeaderMeta label="Name" value={personal.name} />
            <HeaderMeta label="Email" value={personal.email} />
            <HeaderMeta label="Phone" value={personal.phone} />
            <HeaderMeta label="Location" value={personal.location} />
          </>
        }
      />

      <Contact />
      <Marquee label="Get in touch" />
    </>
  )
}