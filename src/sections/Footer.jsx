import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import SocialLinks from '../components/SocialLinks'
import Marquee from '../components/Marquee'
import { EASE } from '../lib/motion'
import { navLinks, personal, site } from '../data/personal'

export default function Footer() {
  const reduce = useReducedMotion()

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface-alt/40">
      {/* Oversized wordmark, cropped by the viewport */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <p className="display whitespace-nowrap px-5 text-[clamp(3.5rem,15vw,12rem)] leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] sm:px-8">
          {personal.lastName.toUpperCase()}
        </p>
      </div>

      <div className="shell pb-10 pt-14 sm:pt-16">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8">
          {/* Identity */}
          <div className="col-span-12 lg:col-span-5">
            <p className="font-display text-[clamp(1.75rem,4.5vw,2.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-primary-text">
              {personal.name}
            </p>

            <ul className="mt-5 space-y-1.5">
              {personal.roles.map((role) => (
                <li key={role} className="flex items-center gap-2.5 text-sm text-secondary-text">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                  {role}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <SocialLinks layout="row" />
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-3 lg:col-start-7">
            <h2 className="eyebrow mb-5">Navigate</h2>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="link-underline inline-block py-2 text-sm text-secondary-text transition-colors duration-300 hover:text-primary-text"
                    data-cursor="link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-6 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow mb-5">Get in touch</h2>
            <address className="not-italic">
              <p className="flex items-start gap-2.5 text-sm text-secondary-text">
                <Icon name="MapPin" size={15} className="mt-0.5 shrink-0 text-accent" />
                <span>{personal.location}</span>
              </p>

              <ul className="mt-4 space-y-1.5">
                <li>
                  <a
                    href={personal.emailHref}
                    className="link-underline flex min-h-11 items-center gap-2.5 py-1 text-sm text-secondary-text transition-colors duration-300 hover:text-primary-text"
                    data-cursor="link"
                  >
                    <Icon name="Mail" size={15} className="shrink-0 text-accent" />
                    <span className="break-all">{personal.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={personal.phoneHref}
                    className="link-underline flex min-h-11 items-center gap-2.5 py-1 text-sm text-secondary-text transition-colors duration-300 hover:text-primary-text"
                    data-cursor="link"
                  >
                    <Icon name="Phone" size={15} className="shrink-0 text-accent" />
                    <span>{personal.phone}</span>
                  </a>
                </li>
              </ul>
            </address>

            <p className="meta mt-6 flex items-center gap-2 text-muted-text">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {personal.availability.label}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-muted-text">
            Designed &amp; Developed by {personal.name}.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="meta text-muted-text">
              &copy; {site.year} {personal.name}. All Rights Reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
              className="group inline-flex min-h-11 items-center gap-2 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-secondary-text transition-colors duration-300 hover:text-accent"
              data-cursor="link"
            >
              <Icon
                name="ArrowUp"
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              Top
            </button>
          </div>
        </div>
      </div>

      {/* Outgoing brand marquee */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <Marquee variant="outline" duration={46} reverse />
      </motion.div>
    </footer>
  )
}