import Icon from './Icon'
import { social } from '../data/social'

/**
 * Social links rendered from src/data/social.js.
 *
 * Entries whose `url` is still `null` render as inert, clearly-labelled
 * elements rather than anchors — the site never ships a fabricated or dead
 * link. Add the real URL to the data file and the element becomes a working
 * external link automatically.
 *
 * @param {object} props
 * @param {'row'|'stack'|'grid'} [props.layout]
 * @param {string} [props.className]
 * @param {boolean} [props.showHandles] show @handle text (stack/grid only)
 */
export default function SocialLinks({ layout = 'row', className = '', showHandles = false }) {
  if (!social.length) return null

  if (layout === 'row') {
    return (
      <ul className={`flex items-center gap-2.5 ${className}`}>
        {social.map((item) =>
          item.url ? (
            <li key={item.id}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer me"
                className="icon-btn"
                aria-label={`${item.label} — opens in a new tab`}
                data-cursor="link"
              >
                <Icon name={item.icon} size={17} />
              </a>
            </li>
          ) : (
            <li key={item.id}>
              <span
                className="icon-btn cursor-default opacity-40"
                aria-label={`${item.label} — profile link not configured yet`}
                title={`${item.label} — add the URL in src/data/social.js`}
              >
                <Icon name={item.icon} size={17} />
              </span>
            </li>
          ),
        )}
      </ul>
    )
  }

  const isStack = layout === 'stack'

  return (
    <ul className={isStack ? `divide-y divide-line border-y border-line ${className}` : className}>
      {social.map((item) => {
        const inner = (
          <>
            <span className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-secondary-text transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                <Icon name={item.icon} size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-primary-text">{item.label}</span>
                {showHandles ? (
                  <span className="meta block truncate">{item.handle}</span>
                ) : null}
              </span>
            </span>

            {item.url ? (
              <Icon
                name="ArrowUpRight"
                size={18}
                className="shrink-0 text-muted-text transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            ) : (
              <span className="meta shrink-0 text-muted-text">Not linked</span>
            )}
          </>
        )

        const shared = `group flex items-center justify-between gap-4 ${
          isStack ? 'py-4' : 'panel card-hover flex-col items-start gap-3 p-5'
        } ${item.url ? '' : 'opacity-55'}`

        return (
          <li key={item.id}>
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer me"
                className={shared}
                aria-label={`${item.label}${showHandles ? ` (${item.handle})` : ''} — opens in a new tab`}
                data-cursor="link"
              >
                {inner}
              </a>
            ) : (
              <span
                className={shared}
                title={`Add the URL for ${item.label} in src/data/social.js to enable this link`}
              >
                {inner}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}