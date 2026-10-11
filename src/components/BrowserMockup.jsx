import Icon from './Icon'
import Reveal from './Reveal'

/**
 * Reusable browser chrome mockup used by the web showcase.
 *
 * Draws a window frame (traffic lights + address bar) around a real screenshot
 * or artwork. The frame is purely decorative, so the inner image carries the
 * meaningful alt text and the frame is hidden from assistive technology.
 *
 * @param {object} props
 * @param {string} props.src path to the preview artwork
 * @param {string} props.alt descriptive alt text for the preview
 * @param {string} [props.url] text shown in the address bar
 * @param {string} [props.caption] small label rendered under the frame
 * @param {number} [props.ratio] height / width, defaults to a laptop ratio
 * @param {boolean} [props.hoverZoom] scale the preview on hover
 */
export default function BrowserMockup({
  src,
  alt,
  url = '',
  caption,
  ratio = 0.625,
  hoverZoom = true,
  className = '',
  loading = 'lazy',
  children,
}) {
  return (
    <figure className={`group/mockup ${className}`}>
      <div className="panel overflow-hidden rounded-[var(--radius-lg)] p-2 transition-colors duration-500 group-hover/mockup:border-line-strong sm:p-2.5">
        {/* Chrome */}
        <div className="flex items-center gap-3 px-1.5 pb-2 pt-1" aria-hidden="true">
          <span className="flex shrink-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3a3a3a]" />
            <span className="h-2 w-2 rounded-full bg-[#3a3a3a]" />
            <span className="h-2 w-2 rounded-full bg-accent/70" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-background/60 px-3 py-1">
            <Icon name="Lock" size={10} className="shrink-0 text-muted-text" />
            <span className="truncate font-mono text-[0.625rem] tracking-[0.06em] text-muted-text">
              {url || 'example.com'}
            </span>
          </span>
        </div>

        {/* Viewport */}
        <div
          className="relative overflow-hidden rounded-[var(--radius-sm)] border border-line bg-background"
          style={{ aspectRatio: `1 / ${ratio}` }}
        >
          <div className="mask-media absolute inset-0">
            <img
              src={src}
              alt={alt}
              width="1440"
              height={String(Math.round(1440 * ratio))}
              loading={loading}
              decoding="async"
              className={`h-full w-full object-cover object-top ${
                hoverZoom ? 'transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)]' : ''
              }`}
            />
          </div>

          {/* Subtle screen sheen */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.07),transparent_38%)]"
            aria-hidden="true"
          />

          {children}
        </div>
      </div>

      {caption ? (
        <Reveal type="fade" y={0}>
          <figcaption className="meta mt-3.5 flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-px w-6 bg-accent" />
            {caption}
          </figcaption>
        </Reveal>
      ) : null}
    </figure>
  )
}

/**
 * Compact variant used inside cards and modals — no chrome, just the framed
 * viewport with a hairline border.
 */
export function MockupFrame({ src, alt, ratio = 0.625, className = '', children }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-sm)] border border-line bg-background ${className}`}
      style={{ aspectRatio: `1 / ${ratio}` }}
    >
      <img
        src={src}
        alt={alt}
        width="1440"
        height={String(Math.round(1440 * ratio))}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
      {children}
    </div>
  )
}