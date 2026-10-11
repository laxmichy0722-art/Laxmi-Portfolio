import Icon from './Icon'
import Reveal from './Reveal'

/**
 * Shared editorial section header: an index marker, a mono eyebrow with an
 * accent rule, and a large display heading. `aside` accepts an optional
 * right-hand note so sections can stay asymmetric instead of centring.
 *
 * @param {object} props
 * @param {string} props.id anchor target (applied to the wrapping element)
 * @param {string} props.eyebrow
 * @param {string} props.title plain-text line of the heading
 * @param {string} [props.titleAccent] optional accent-coloured line
 * @param {string} [props.lead]
 * @param {React.ReactNode} [props.aside]
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  titleAccent,
  lead,
  aside,
  headingLevel: Heading = 'h2',
  headingId,
  className = '',
  children,
}) {
  const labelId = headingId ?? `${id}-heading`

  return (
    <div id={id} className={`shell scroll-mt-[var(--spacing-nav)] ${className}`}>
      <div className="grid grid-cols-12 gap-y-8 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-7 xl:col-span-6">
          <Reveal type="fade" y={0}>
            <p className="eyebrow flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-accent sm:w-12"
              />
              {eyebrow}
            </p>
          </Reveal>

          <Reveal
            as={Heading}
            id={labelId}
            delay={0.05}
            className="display mt-6 text-[clamp(2.6rem,8vw,5.5rem)]"
          >
            {title}
            {titleAccent ? (
              <>
                {' '}
                <span className="accent-text">{titleAccent}</span>
              </>
            ) : null}
          </Reveal>

          {lead ? (
            <Reveal delay={0.12} className="body-lg mt-7 max-w-xl">
              {lead}
            </Reveal>
          ) : null}
        </div>

        {aside ? (
          <Reveal
            delay={0.16}
            type="right"
            className="col-span-12 flex items-end lg:col-span-4 lg:col-start-9 xl:col-span-5 xl:col-start-8"
          >
            {aside}
          </Reveal>
        ) : null}

        {children}
      </div>
    </div>
  )
}

/** Small labelled index used on section eyebrows ("01 / 09"). */
export function SectionIndex({ current, total, className = '' }) {
  return (
    <span className={`meta ${className}`}>
      {String(current).padStart(2, '0')}
      <span className="text-muted-text"> / {String(total).padStart(2, '0')}</span>
    </span>
  )
}

/** Small key/value row used in several side notes. */
export function SpecRow({ label, value, icon }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 last:border-b-0">
      <span className="eyebrow flex shrink-0 items-center gap-2">
        {icon ? <Icon name={icon} size={14} /> : null}
        {label}
      </span>
      <span className="meta text-right text-primary-text">{value}</span>
    </div>
  )
}