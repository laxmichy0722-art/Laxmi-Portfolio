import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ButtonLink } from '../components/Button'
import Icon from '../components/Icon'
import Marquee from '../components/Marquee'
import { EASE } from '../lib/motion'
import { personal } from '../data/personal'

/**
 * One line of display type, revealed from behind a mask.
 *
 * The mask keeps `overflow: hidden` (needed for the wipe) and adds enough
 * bottom padding that descenders on tight leading — commas, y, g — are never
 * shaved off by the clip.
 */
function MaskedLine({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) return <span className={`block ${className}`}>{children} </span>

  return (
    <span className="block overflow-hidden pb-[0.14em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}{' '}
      </motion.span>
    </span>
  )
}

/** Live clock for the studio's timezone — real data, not decoration. */
function useKathmanduTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date())

    setTime(format())
    const id = window.setInterval(() => setTime(format()), 20000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

const SWATCHES = [
  { name: 'Ink', hex: '#080808' },
  { name: 'Accent', hex: '#FF5A1F' },
  { name: 'Rose', hex: '#FF3158' },
  { name: 'Paper', hex: '#F4F1EC' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  const time = useKathmanduTime()
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle parallax only — enough to feel alive, never enough to distract.
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const typeY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-8%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.25])

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/* ---------------------------------------------------------------- bg */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {/* Baseline grid */}
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: 'calc(100% / 6) 100%',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '100% 6.25rem',
          }}
        />
        {/* Accent bloom */}
        <motion.div
          className="absolute -right-[18%] top-[-12%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.22),transparent_66%)] blur-2xl"
          style={{ opacity: glowOpacity }}
        />
        <motion.div
          className="absolute -bottom-[22%] left-[-14%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,49,88,0.13),transparent_68%)] blur-2xl"
          style={{ opacity: glowOpacity }}
        />
        <div className="grain" />
      </div>

      {/* Giant ghost word, cropped by the viewport edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 select-none xl:block"
      >
        <span className="display whitespace-nowrap text-[16rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]">
          STUDIO
        </span>
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col pt-[var(--spacing-nav)]">
        {/* ------------------------------------------------------- top strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-4"
        >
          <p className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-[pulse-dot_2.4s_ease-in-out_infinite] rounded-full bg-accent" />
            </span>
            <span className="meta text-primary-text">{personal.availability.label}</span>
          </p>

          <p className="meta flex items-center gap-2 text-muted-text">
            <Icon name="MapPin" size={13} className="text-accent" />
            {personal.location}
            {time ? (
              <>
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
                <span className="sr-only">Local studio time</span>
                <span aria-hidden="true">{time} NPT</span>
              </>
            ) : null}
          </p>
        </motion.div>

        {/* ------------------------------------------------------------ main */}
        <div className="grid flex-1 grid-cols-12 items-center gap-x-6 gap-y-8 py-8 sm:gap-y-10 sm:py-10 lg:gap-x-8 lg:gap-y-10 lg:py-20">
          {/* Type column */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-6">
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="eyebrow flex items-center gap-3"
            >
              <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
              {personal.profession}
            </motion.p>

            <motion.h1
              id="hero-title"
              style={{ y: typeY }}
              className="display mt-6 text-[clamp(2.9rem,10.5vw,7.5rem)]"
            >
              <MaskedLine delay={0.35}>Hello,</MaskedLine>
              <MaskedLine delay={0.45}>
                I&rsquo;m <span className="accent-text">Laxmi</span>
              </MaskedLine>
              <MaskedLine delay={0.55}>Chaudhary.</MaskedLine>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.75, ease: EASE }}
              className="mt-7 font-display text-[clamp(1.15rem,2.9vw,1.75rem)] font-bold uppercase leading-[1.08] tracking-[-0.025em] text-primary-text"
            >
              I design ideas
              <br className="hidden sm:block" /> into <span className="accent-text">experiences</span>.
            </motion.p>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.85, ease: EASE }}
              className="body-lg mt-6 max-w-xl"
            >
              I&rsquo;m Laxmi Chaudhary, a Graphic Designer and Web Designer creating bold visual
              identities, engaging interfaces and modern digital experiences.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.95, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <ButtonLink to="/work" variant="primary" magnetic>
                Explore My Work
                <Icon name="ArrowDown" size={15} />
              </ButtonLink>
              <ButtonLink to="/contact" variant="ghost" magnetic>
                Let&rsquo;s Work Together
                <Icon name="ArrowUpRight" size={15} />
              </ButtonLink>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
              className="mt-9 hidden max-w-lg grid-cols-3 gap-x-8 gap-y-5 border-t border-line pt-7 sm:grid lg:mt-11"
            >
              {[
                { label: 'Based in', value: 'Imadol, Lalitpur' },
                { label: 'Discipline', value: 'Design + Build' },
                { label: 'Focus', value: 'Brand, UI, Web' },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-primary-text">{item.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Visual column */}
          <motion.div
            style={{ y: portraitY }}
            className="col-span-12 lg:col-span-5 lg:pl-2 xl:col-span-5 xl:col-start-8"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
              className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] md:max-w-[21rem] lg:max-w-none"
            >
              {/* Rotated side label */}
              <span
                aria-hidden="true"
                className="absolute -left-1 top-8 hidden -rotate-90 origin-left font-mono text-[0.625rem] uppercase tracking-[0.34em] text-muted-text xl:block"
              >
                Portfolio — 2026
              </span>

              {/* Geometric frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[var(--radius-xl)] border border-line"
              />
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-full border border-dashed border-accent/40"
              />

              {/* Portrait */}
              <div className="mask-media relative overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface">
                <img
                  src={personal.portrait}
                  alt={`Portrait of ${personal.name}, ${personal.profession} based in ${personal.location}`}
                  width="900"
                  height="1120"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[5/6] w-full object-cover lg:aspect-[900/1120]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.6),transparent_45%)]"
                />
                <span className="meta absolute bottom-4 left-4 flex items-center gap-2 text-primary-text">
                  <Icon name="Camera" size={13} className="text-accent" />
                  Studio portrait
                </span>
              </div>

              {/* Floating UI preview card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
                className="absolute -bottom-8 -left-2 w-[13.5rem] rounded-[var(--radius-md)] border border-line bg-surface/90 p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md sm:-left-6 sm:w-56"
              >
                <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
                  <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="meta ml-auto text-[0.5625rem] text-muted-text">ui.preview</span>
                </div>
                <div className="overflow-hidden rounded-[var(--radius-xs)] border border-line">
                  <img
                    src="/images/projects/site-portfolio.svg"
                    alt="Preview of a dark UI layout with a sidebar and content cards"
                    width="1440"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <p className="meta mt-2 flex items-center gap-1.5 text-[0.5625rem] text-muted-text">
                  <Icon name="Layers" size={11} className="text-accent" />
                  Design system / components
                </p>
              </motion.div>

              {/* Swatch strip */}
              <motion.div
                initial={reduce ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
                className="absolute -right-2 top-8 hidden rounded-[var(--radius-sm)] border border-line bg-surface/90 p-2.5 backdrop-blur-md sm:block xl:-right-6"
              >
                <p className="eyebrow mb-2 text-[0.5625rem]">Palette</p>
                <ul className="flex flex-col gap-1.5">
                  {SWATCHES.map((swatch) => (
                    <li key={swatch.hex} className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 rounded-[3px] border border-line"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[0.5625rem] tracking-[0.08em] text-secondary-text">
                        {swatch.hex}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Floating shape */}
              <motion.span
                aria-hidden="true"
                className="absolute -right-3 bottom-24 hidden h-10 w-10 rotate-12 rounded-[10px] border border-accent/50 bg-accent/10 xl:block"
                animate={reduce ? undefined : { y: [0, -16, 0], rotate: [12, 20, 12] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ---------------------------------------------------- bottom strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.25, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5"
        >
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault()
              handleAnchorClick('about', -8)
            }}
            className="group flex items-center gap-3"
            data-cursor="link"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
              <Icon name="ArrowDown" size={15} />
            </span>
            <span className="eyebrow transition-colors duration-300 group-hover:text-primary-text">
              Scroll to explore
            </span>
          </a>

          <ul className="hidden flex-wrap items-center gap-x-6 gap-y-2 sm:flex">
            {personal.roles.map((role) => (
              <li key={role} className="meta flex items-center gap-2 text-muted-text">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                {role}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <Marquee duration={42} label="Roles" />
    </section>
  )
}