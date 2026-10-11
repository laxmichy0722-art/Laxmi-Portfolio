/**
 * Contact form validation + submission.
 *
 * Submission logic is intentionally isolated from the UI (src/sections/Contact.jsx)
 * so a real backend can be wired in later without touching the component.
 *
 * Behaviour:
 *  1. If `VITE_CONTACT_ENDPOINT` is set  -> JSON POST to that endpoint.
 *  2. Otherwise                         -> prefilled `mailto:` handoff to the
 *                                           studio email, so the form is still
 *                                           genuinely usable with no backend.
 *
 * No API keys or secrets live in the frontend.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,79}$/u

export const initialFormValues = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
}

/**
 * Validates form values.
 * @returns {Record<string, string>} field -> human readable error message.
 *          An empty object means the form is valid.
 */
export function validateForm(values) {
  const errors = {}

  const name = values.name.trim()
  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (!NAME_RE.test(name)) {
    errors.name = 'Name should be at least 2 characters, letters only.'
  }

  const email = values.email.trim()
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'That email address does not look valid.'
  }

  if (!values.projectType) {
    errors.projectType = 'Please select a project type.'
  }

  if (!values.budget) {
    errors.budget = 'Please select a budget range.'
  }

  const message = values.message.trim()
  if (!message) {
    errors.message = 'Please tell me a little about the project.'
  } else if (message.length < 20) {
    errors.message = 'A little more detail helps — at least 20 characters.'
  } else if (message.length > 2000) {
    errors.message = 'Please keep this under 2000 characters.'
  }

  return errors
}

/** Human-readable labels used to build the email subject + body. */
const LABELS = {
  name: 'Name',
  email: 'Email',
  projectType: 'Project type',
  budget: 'Budget',
  message: 'Message',
}

export function buildMessageText(values) {
  return Object.entries(LABELS)
    .map(([key, label]) => `${label}: ${values[key]?.trim() || '—'}`)
    .join('\n')
}

export function buildSubject(values) {
  const type = values.projectType?.trim() || 'New project'
  const name = values.name.trim() || 'Website enquiry'
  return `${type} enquiry — ${name}`
}

/**
 * Submits the enquiry.
 *
 * @param {typeof initialFormValues} values
 * @param {{ endpoint?: string, toEmail: string }} options
 * @returns {Promise<{ ok: true, mode: 'api'|'mailto' } | { ok: false, error: string }>}
 */
export async function submitEnquiry(values, { endpoint = '', toEmail = '' } = {}) {
  const payload = {
    name: values.name.trim(),
    email: values.email.trim(),
    projectType: values.projectType,
    budget: values.budget,
    message: values.message.trim(),
    // Context that is useful to you, sent as metadata only.
    source: 'laxmichy0722.com portfolio',
    submittedAt: new Date().toISOString(),
  }

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        return {
          ok: false,
          error: `Your message could not be sent (error ${response.status}). Please email ${toEmail} directly.`,
        }
      }

      return { ok: true, mode: 'api' }
    } catch {
      return {
        ok: false,
        error: `Network error — the message was not sent. Please email ${toEmail} directly.`,
      }
    }
  }

  // No backend configured: hand off to the visitor's email client.
  const subject = encodeURIComponent(buildSubject(values))
  const body = encodeURIComponent(`${buildMessageText(values)}\n\n— Sent from the portfolio website`)

  try {
    window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`
    return { ok: true, mode: 'mailto' }
  } catch {
    return {
      ok: false,
      error: `Could not open your email app. Please write directly to ${toEmail}.`,
    }
  }
}
