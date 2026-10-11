import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'
import SectionHeading from '../components/SectionHeading'
import { FilterBar } from '../components/ProjectCard'
import { EASE } from '../lib/motion'
import { galleryCategories, galleryItems } from '../data/gallery'

export default function GraphicDesignGallery() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visible = useMemo(
    () =>
      filter === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  )

  const openLightbox = useCallback((item) => {
    const index = visible.findIndex((entry) => entry.id === item.id)
    setLightboxIndex(index < 0 ? null : index)
  }, [visible])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  // Filtering invalidates the open lightbox position.
  const handleFilter = (next) => {
    setLightboxIndex(null)
    setFilter(next)
  }

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden border-y border-line bg-surface-alt/40 py-[var(--spacing-section)]"
    >
      <SectionHeading
        id="gallery"
        eyebrow="Graphic design archive"
        title="The gallery."
        titleAccent="Type, colour, form."
        lead="Posters, brand studies and typographic experiments. Select any piece to open it full screen — then use the arrow keys to move through the set."
      />

      <div className="shell mt-12 sm:mt-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <FilterBar
            options={galleryCategories}
            value={filter}
            onChange={handleFilter}
            idPrefix="gallery-filter"
          />

          <p aria-live="polite" className="meta shrink-0 text-muted-text">
            {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {/* Masonry via CSS multi-column — no JS layout, no reflow cost. */}
        {visible.length > 0 ? (
          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {visible.map((item, index) => (
              <motion.li
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: Math.min(index, 5) * 0.05, ease: EASE }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  className="group relative block w-full overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface text-left transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong"
                  aria-label={`Open ${item.title} full screen`}
                  data-cursor="media"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                    className="w-full"
                    style={{ aspectRatio: `${item.w} / ${item.h}` }}
                  />

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.82),transparent_52%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Zoom affordance */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-primary-text/25 bg-background/70 text-primary-text opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Icon name="Maximize" size={15} />
                  </span>

                  <span className="absolute inset-x-0 bottom-0 block p-4">
                    <span className="meta block text-[0.625rem] text-accent">
                      {item.categoryLabel}
                    </span>
                    <span className="mt-1 block font-display text-lg font-extrabold uppercase leading-tight tracking-[-0.02em] text-primary-text">
                      {item.title}
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="panel mt-10 p-8 text-center text-sm text-secondary-text">
            Nothing in this category yet — new pieces are added regularly.
          </p>
        )}

        {/* Keyboard affordance note */}
        <Reveal delay={0.08} className="mt-10">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6">
            <span className="meta flex items-center gap-2 text-muted-text">
              <Icon name="Keyboard" size={15} className="text-accent" />
              Viewer shortcuts
            </span>
            <span className="meta text-muted-text">
              <kbd className="rounded border border-line px-1.5 py-0.5 text-primary-text">←</kbd>{' '}
              <kbd className="rounded border border-line px-1.5 py-0.5 text-primary-text">→</kbd>{' '}
              navigate
            </span>
            <span className="meta text-muted-text">
              <kbd className="rounded border border-line px-1.5 py-0.5 text-primary-text">Esc</kbd>{' '}
              close
            </span>
          </p>
        </Reveal>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && visible[lightboxIndex] ? (
          <Lightbox
            key="lightbox"
            items={visible}
            index={lightboxIndex}
            onIndexChange={setLightboxIndex}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}