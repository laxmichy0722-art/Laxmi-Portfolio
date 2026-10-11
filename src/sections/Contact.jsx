import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SocialLinks from '../components/SocialLinks'
import { EASE } from '../lib/motion'
import { budgets, contactEndpoint, projectTypes } from '../data/contact'
import { personal } from '../data/personal'
import { initialFormValues, submitEnquiry, validateForm } from '../lib/contact'

/** Single labelled field with inline error messaging. */
function Field({ id, label, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow mb-2.5 block text-secondary-text">
        {label}
      </label>
      {children}

      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mt-2 flex items-start gap-1.5 overflow-hidden text-xs text-[var(--color-accent-secondary)]"
          >
            <Icon name="AlertCircle" size={13} className="mt-px shrink-0" />
            <span>{error}</span>
          </motion.p>
        ) : null}
      </AnimatePresence>

      {hint ? (
        <p id={`${id}-hint`} className="meta mt-2 text-muted-text">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export default function Contact() {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const formRef = useRef(null)

  const [values, setValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [submitError, setSubmitError] = useState('')

  const fieldId = (name) => `${uid}-${name}`

  const update = (name) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (touched[name] || errors[name]) {
      setErrors(validateForm({ ...values, [name]: value }))
    }
  }

  const blur = (name) => () => {
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validateForm(values))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    setTouched(
      Object.keys(initialFormValues).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
    )

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setSubmitError('')
      // Move focus to the first invalid control for keyboard and screen readers.
      const firstInvalid = formRef.current?.querySelector('[aria-invalid="true"]')
      firstInvalid?.focus()
      return
    }

    setStatus('submitting')
    setSubmitError('')

    const result = await submitEnquiry(values, {
      endpoint: contactEndpoint,
      toEmail: personal.email,
    })

    if (result.ok) {
      setStatus('success')
      setValues(initialFormValues)
      setTouched({})
      return
    }

    setStatus('error')
    setSubmitError(result.error)
  }

  const resetForm = () => {
    setStatus('idle')
    setValues(initialFormValues)
    setErrors({})
    setTouched({})
    setSubmitError('')
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-[var(--spacing-section)]"
    >
      {/* Accent bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.16),transparent_66%)] blur-2xl"
      />

      <div className="shell relative">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-x-8">
          {/* ------------------------------------------------------ left col */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal type="fade" y={0}>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-accent sm:w-12" />
                Contact
              </p>
            </Reveal>

            <Reveal
              delay={0.05}
              as="h2"
              id="contact-heading"
              className="display mt-6 text-[clamp(2.4rem,7.5vw,5rem)]"
            >
              <span className="block">Let&rsquo;s create </span>
              <span className="accent-text block">something great </span>
              <span className="block">together.</span>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 space-y-6">
              <address className="not-italic">
                <p className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                  {personal.name}
                </p>
                <p className="meta mt-1.5 text-muted-text">{personal.location}</p>

                <ul className="mt-6 space-y-3">
                  <li>
                    <a
                      href={personal.emailHref}
                      className="group flex items-center gap-3 text-sm text-secondary-text transition-colors duration-300 hover:text-accent"
                      data-cursor="link"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent">
                        <Icon name="Mail" size={15} />
                      </span>
                      <span className="link-underline">{personal.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={personal.phoneHref}
                      className="group flex items-center gap-3 text-sm text-secondary-text transition-colors duration-300 hover:text-accent"
                      data-cursor="link"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent">
                        <Icon name="Phone" size={15} />
                      </span>
                      <span className="link-underline">{personal.phone}</span>
                    </a>
                  </li>
                </ul>
              </address>

              <div className="border-t border-line pt-6">
                <p className="eyebrow mb-3.5">Find me online</p>
                <SocialLinks layout="row" />
              </div>
            </Reveal>
          </div>

          {/* ----------------------------------------------------- right col */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal type="right" className="panel overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
                <h3 className="font-display text-base font-extrabold uppercase tracking-[-0.02em] text-primary-text">
                  Project enquiry
                </h3>
                <p className="meta flex items-center gap-2 text-muted-text">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  Replies by email
                </p>
              </div>

              {/* ------------------------------------------------------ success */}
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    role="status"
                    className="flex flex-col items-start px-5 py-14 text-center sm:px-10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent bg-accent text-background">
                      <Icon name="Check" size={24} />
                    </span>
                    <h4 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-primary-text">
                      Message ready
                    </h4>
                    <p className="body-lg mt-3 max-w-sm">
                      Your email app should have opened with the enquiry prefilled. If it
                      didn&rsquo;t, write to{' '}
                      <a
                        href={personal.emailHref}
                        className="link-underline text-accent"
                        data-cursor="link"
                      >
                        {personal.email}
                      </a>{' '}
                      directly.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn btn-ghost mt-7"
                      data-cursor="link"
                    >
                      Send another
                      <Icon name="ArrowRight" size={15} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    initial={false}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="px-5 py-6 sm:px-7 sm:py-7"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id={fieldId('name')} label="Name" error={errors.name} className="sm:col-span-1">
                        <input
                          id={fieldId('name')}
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          className="field"
                          value={values.name}
                          onChange={update('name')}
                          onBlur={blur('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? `${fieldId('name')}-error` : undefined}
                          disabled={status === 'submitting'}
                        />
                      </Field>

                      <Field id={fieldId('email')} label="Email" error={errors.email} className="sm:col-span-1">
                        <input
                          id={fieldId('email')}
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder="you@company.com"
                          className="field"
                          value={values.email}
                          onChange={update('email')}
                          onBlur={blur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
                          disabled={status === 'submitting'}
                        />
                      </Field>

                      <Field
                        id={fieldId('projectType')}
                        label="Project type"
                        error={errors.projectType}
                        className="sm:col-span-1"
                      >
                        <select
                          id={fieldId('projectType')}
                          name="projectType"
                          className="field"
                          value={values.projectType}
                          onChange={update('projectType')}
                          onBlur={blur('projectType')}
                          aria-invalid={Boolean(errors.projectType)}
                          aria-describedby={
                            errors.projectType ? `${fieldId('projectType')}-error` : undefined
                          }
                          disabled={status === 'submitting'}
                        >
                          <option value="">Select one</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <Field
                        id={fieldId('budget')}
                        label="Budget"
                        error={errors.budget}
                        className="sm:col-span-1"
                      >
                        <select
                          id={fieldId('budget')}
                          name="budget"
                          className="field"
                          value={values.budget}
                          onChange={update('budget')}
                          onBlur={blur('budget')}
                          aria-invalid={Boolean(errors.budget)}
                          aria-describedby={errors.budget ? `${fieldId('budget')}-error` : undefined}
                          disabled={status === 'submitting'}
                        >
                          <option value="">Select a range</option>
                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <Field
                        id={fieldId('message')}
                        label="Message"
                        error={errors.message}
                        hint={`${values.message.trim().length} / 2000 characters`}
                        className="sm:col-span-2"
                      >
                        <textarea
                          id={fieldId('message')}
                          name="message"
                          rows={5}
                          placeholder="What are you making, who is it for, and when does it need to be ready?"
                          className="field"
                          value={values.message}
                          onChange={update('message')}
                          onBlur={blur('message')}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? `${fieldId('message')}-error` : undefined
                          }
                          disabled={status === 'submitting'}
                        />
                      </Field>
                    </div>

                    {/* Submit-level feedback */}
                    <div aria-live="polite" className="mt-5">
                      {status === 'error' && submitError ? (
                        <p className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-[var(--color-accent-secondary)]/40 bg-[var(--color-accent-secondary)]/10 px-4 py-3 text-sm text-[var(--color-accent-secondary)]">
                          <Icon name="AlertCircle" size={15} className="mt-0.5 shrink-0" />
                          <span>{submitError}</span>
                        </p>
                      ) : null}

                      {status === 'error' && hasErrors && !submitError ? (
                        <p className="flex items-start gap-2 text-sm text-secondary-text">
                          <Icon name="Info" size={15} className="mt-0.5 shrink-0 text-accent" />
                          <span>
                            Please fix the {Object.keys(errors).length} highlighted{' '}
                            {Object.keys(errors).length === 1 ? 'field' : 'fields'} above.
                          </span>
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-6 flex flex-col-reverse items-stretch gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="meta max-w-xs text-muted-text">
                        No newsletter, no CRM. Your details only go to Laxmi.
                      </p>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="btn btn-primary self-start sm:self-auto"
                        data-cursor="link"
                      >
                        {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                        <Icon
                          name={status === 'submitting' ? 'Loader' : 'Send'}
                          size={15}
                          className={status === 'submitting' && !reduce ? 'animate-spin' : ''}
                        />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}