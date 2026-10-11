/**
 * Contact form options — editable.
 */
export const projectTypes = [
  'Graphic Design',
  'Brand Identity',
  'UI/UX Design',
  'Web Design',
  'Web Development',
  'Something else',
]

export const budgets = [
  'Under NPR 20,000',
  'NPR 20,000 — 50,000',
  'NPR 50,000 — 100,000',
  'NPR 100,000 — 200,000',
  'NPR 200,000+',
  'Not sure yet',
]

/**
 * Where a live form should POST to. Set via environment variable so no
 * endpoint or key is ever committed to the frontend bundle.
 *
 *   .env.local  ->  VITE_CONTACT_ENDPOINT=https://your-form-service/endpoint
 *
 * Leave it unset and the app falls back to a prefilled `mailto:` handoff to
 * laxmichy0722@gmail.com, which works with zero backend configuration.
 */
export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT || ''

export default { projectTypes, budgets, contactEndpoint }
