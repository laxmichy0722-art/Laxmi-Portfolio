import { useEffect } from 'react'

/**
 * Sets the document title, meta description, canonical URL and social tags for
 * the active route, keeping them in sync with client-side navigation.
 *
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.description
 * @param {string} options.path route path, used for canonical + og:url
 * @param {string} [options.image] social preview image URL
 */
const upsertMeta = (selector, attrs) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value))
}

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    document.head.appendChild(el)
  }
  el.setAttribute('rel', rel)
  el.setAttribute('href', href)
}

export function usePageMeta({ title, description, path = '/', image }) {
  useEffect(() => {
    if (!title) return

    document.title = title

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description })
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      })
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      })
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })

    if (image) {
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
    }

    if (path) {
      const url = `${window.location.origin}${path}`
      upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url })
      upsertLink('canonical', url)
    }
  }, [title, description, path, image])
}

export default usePageMeta