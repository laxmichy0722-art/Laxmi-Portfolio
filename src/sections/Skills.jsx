import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EASE } from '../lib/motion'
import useMediaQuery from '../hooks/useMediaQuery'
import { skillGroups, strengths } from '../data/skills'

/**
 * Skills & tools.
 *
 * Deliberately no proficiency bars or invented percentages — the tools are shown
 * as an interactive inventory instead, with a detail panel that surfaces what
 * each tool is actually used for in this practice.
 *
 * @param {object} props
 * @param {string} props.tool name from the skills data
 */
const TOOL_NOTES = {
  'Adobe Photoshop': 'Raster editing, photo treatment, mockups and print-ready artwork.',
  'Adobe Illustrator': 'Vector logo systems, icons, illustration and layout.',
  Figma: 'Wireframes, components, auto-layout and interactive prototypes.',
  Canva: 'Quick-turn social assets, templates and share-ready exports.',
  'Adobe InDesign': 'Multi-page editorial layout — menus, brochures and long documents.',
  HTML: 'Semantic, accessible structure for every page.',
  CSS: 'Modern layout: grid, flexbox, custom properties and fluid type scales.',
  JavaScript: 'Interaction, state and DOM behaviour without framework overhead.',
  React: 'Component-driven interfaces for this portfolio and future builds.',
  'Responsive Design': 'Mobile-first layouts verified from 375px to 1920px.',
  'Node.js': 'Server-side JavaScript for tooling, APIs and small utilities.',
  'REST API': 'Consuming and wiring third-party data into interfaces.',
  Git: 'Version control with clear, reviewable commit history.',
  GitHub: 'Hosting repositories, issues and collaborative workflows.',
  'Database Basics': 'Relational concepts, queries and clean data modelling.',
}

export default function Skills() {
  const reduce = useReducedMotion()
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)')
  const [activeTool, setActiveTool] = useState('Figma')

  const note = TOOL_NOTES[activeTool]

  return (
    <section
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-y border-line bg-surface-alt/40 py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="skills"
        eyebrow="Skills & tools"
        title="The toolkit."
        titleAccent="Design to deploy."
        lead="The software behind the work. Select a tool to see how it is used here."
        aside={
          <div className="panel w-full p-5 sm:p-6">
            <p className="eyebrow mb-2">Selected tool</p>
            <p aria-live="polite" className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-accent">
              {activeTool}
            </p>
            <p className="mt-3 min-h-[3.5rem] text-sm leading-relaxed text-secondary-text">
              {note}
            </p>
          </div>
        }
      />

      <div className="shell mt-14 sm:mt-20">
        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: groupIndex * 0.08, ease: EASE }}
              className={`panel flex flex-col p-6 sm:p-7 ${
                // Stagger heights so the three panels never read as one flat row.
                groupIndex === 1 ? 'lg:mt-10' : groupIndex === 2 ? 'lg:mt-20' : ''
              }`}
            >
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-line text-accent">
                  <Icon name={group.icon} size={19} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                    {group.label}
                  </h3>
                  <p className="meta text-muted-text">
                    {String(group.items.length).padStart(2, '0')} tools
                  </p>
                </div>
              </div>

              <ul className="mt-5 flex flex-1 flex-col">
                {group.items.map((item, index) => {
                  const isActive = activeTool === item.name

                  return (
                    <li key={item.name} className="border-b border-line last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setActiveTool(item.name)}
                        onMouseEnter={() => canHover && setActiveTool(item.name)}
                        aria-pressed={isActive}
                        className="group flex w-full items-center gap-3.5 py-3.5 text-left"
                        data-cursor="link"
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-colors duration-300 ${
                            isActive
                              ? 'border-accent bg-accent text-background'
                              : 'border-line text-secondary-text group-hover:border-accent group-hover:text-accent'
                          }`}
                        >
                          <Icon name={item.icon} size={15} />
                        </span>
                        <span
                          className={`flex-1 text-sm font-medium transition-colors duration-300 ${
                            isActive ? 'text-primary-text' : 'text-secondary-text group-hover:text-primary-text'
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="meta text-[0.625rem] text-muted-text">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Approach */}
        <div className="mt-16 sm:mt-24">
          <Reveal type="fade" y={0}>
            <div className="flex items-center gap-4">
              <h3 className="eyebrow">How the work is approached</h3>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>
          </Reveal>

          <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
            {strengths.map((strength, index) => (
              <motion.li
                key={strength.title}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
                className="group relative bg-surface-alt p-6 transition-colors duration-500 hover:bg-surface sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100"
                />
                <h4 className="font-display text-lg font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                  {strength.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                  {strength.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Continuously running tools note */}
        <Reveal delay={0.06} className="mt-10">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-secondary-text">
            <Icon name="Sparkles" size={16} className="shrink-0 text-accent" />
            Currently learning and expanding into new tools and techniques.
          </p>
        </Reveal>
      </div>

      {/* Cross-fade strip that mirrors the active tool */}
      <div className="sr-only" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeTool}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {activeTool}: {note}
          </motion.span>
        </AnimatePresence>
      </div>
    </section>
  )
}