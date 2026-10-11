import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Modal from './Modal'
import Icon from './Icon'
import { EASE } from '../lib/motion'
import { personal } from '../data/personal'
import SocialLinks from './SocialLinks'

/**
 * Fullscreen mobile navigation. Uses the shared Modal primitive for Escape
 * handling, focus trapping and background scroll lock, then staggers the links
 * in as an editorial list of oversized type.
 *
 * Links are real routes; the active item is derived from the current pathname.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {Array<{id: string, label: string, path: string}>} props.links
 * @param {string} props.titleId
 */
export default function MobileMenu({ open, onClose, links, titleId }) {
  const reduce = useReducedMotion()

  const isCurrent = (path) =>
    path === '/' ? window.location.pathname === '/' : window.location.pathname.startsWith(path)

  const linkVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.08 + index * 0.055, ease: EASE },
    }),
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="fullscreen"
      labelledBy={titleId}
      panelClassName="bg-background noise"
      className="[background-color:var(--color-background)]"
    >
      <h2 id={titleId} className="sr-only">
        Site navigation
      </h2>

      <div className="grain" aria-hidden="true" />

      <div className="flex min-h-full flex-col overflow-y-auto px-5 pb-8 pt-[calc(var(--spacing-nav)+0.5rem)] sm:px-8">
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
          className="flex-1"
        >
          <ul className="divide-y divide-line border-t border-line">
            {links.map((link, index) => {
              const isActive = isCurrent(link.path)
              return (
                <motion.li key={link.id} custom={index} variants={reduce ? undefined : linkVariants}>
                  <Link
                    to={link.path}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className="group flex items-baseline gap-4 py-4 sm:gap-6 sm:py-5"
                    data-cursor="link"
                  >
                    <span
                      className={`meta shrink-0 transition-colors duration-300 ${
                        isActive ? 'text-accent' : 'text-muted-text'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`display text-[clamp(2.1rem,11vw,4rem)] transition-colors duration-300 ${
                        isActive ? 'text-accent' : 'text-primary-text group-hover:text-accent'
                      }`}
                    >
                      {link.label}
                    </span>
                    <Icon
                      name="ArrowUpRight"
                      size={22}
                      className="ml-auto shrink-0 self-center text-muted-text transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.4, ease: EASE }}
          className="mt-10 border-t border-line pt-6"
        >
          <a
            href={personal.emailHref}
            className="link-underline flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary-text"
            data-cursor="link"
          >
            <Icon name="Mail" size={15} className="text-accent" />
            {personal.email}
          </a>
          <a
            href={personal.phoneHref}
            className="link-underline mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-secondary-text"
            data-cursor="link"
          >
            <Icon name="Phone" size={15} className="text-accent" />
            {personal.phone}
          </a>

          <div className="mt-6">
            <SocialLinks layout="row" className="flex-wrap" />
          </div>
        </motion.div>
      </div>
    </Modal>
  )
}