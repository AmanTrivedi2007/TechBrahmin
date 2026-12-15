import { useEffect, useRef, useState } from 'react'
import { useSubmit } from '../api'
import { Head, useTitle } from '../components/ui'
import { FormField } from '../components/FormField'
import { SERVICES } from '../data'
import { SITE_CONTACT } from '../config/site'

const EMPTY = { name: '', email: '', mobile_number: '', company: '', service: '', message: '', website: '' }

export default function Contact() {
  useTitle('Contact')
  const [f, setF] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [s, submit] = useSubmit('/api/contact')
  const statusRef = useRef(null)
  const set = key => event => {
    setF(current => ({ ...current, [key]: event.target.value }))
    if (errors[key]) setErrors(current => ({ ...current, [key]: '' }))
  }

  useEffect(() => {
    if (s === 'sent') {
      /* eslint-disable react-hooks/set-state-in-effect */
      setF(EMPTY)
      setErrors({})
      /* eslint-enable react-hooks/set-state-in-effect */
      statusRef.current?.focus()
    }
  }, [s])

  const validate = () => {
    const next = {}
    if (!f.name.trim()) next.name = 'Enter your name.'
    if (!f.email.trim()) next.email = 'Enter your work email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) next.email = 'Enter a valid email address.'
    if (!f.mobile_number.trim()) next.mobile_number = 'Enter a phone number.'
    else if (!/^[0-9+\-\s()]*$/.test(f.mobile_number.trim()) || f.mobile_number.trim().length !== 10) next.mobile_number = 'Enter a valid 10-digit phone number.'
    if (!f.message.trim()) next.message = 'Tell us about your project.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = event => {
    event.preventDefault()
    if (!validate()) return
    const { website, ...data } = f
    submit(Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value.trim()])), website)
  }

  const statusMessage = s === 'sent'
    ? 'Thank you. We have received your message.'
    : s === 'limit'
      ? 'Too many attempts. Please wait before trying again.'
      : s === 'error'
        ? 'We could not send your message. Please check your connection and try again.'
        : ''

  return (
    <section className="wrap page contact-page">
      <div className="contact-layout">
        <aside className="contact-intro">
          <Head t="Tell us what you're building" p="Share a few details and we'll get back to you soon." />
          <div className="contact-details">
            <span>Email</span>
            <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
          </div>
        </aside>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="form-grid">
            <FormField id="contact-name" label="Name" error={errors.name}>
              {controlProps => (
                <input {...controlProps} id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder="Full name" value={f.name} onChange={set('name')} />
              )}
            </FormField>

            <FormField id="contact-email" label="Work email" error={errors.email}>
              {controlProps => (
                <input {...controlProps} id="contact-email" name="email" required type="email" maxLength={200} autoComplete="email" placeholder="name@company.com" value={f.email} onChange={set('email')} />
              )}
            </FormField>

            <FormField id="contact-phone" label="Phone" error={errors.mobile_number}>
              {controlProps => (
                <input {...controlProps} id="contact-phone" name="mobile_number" required type="tel" inputMode="tel" autoComplete="tel" maxLength={10} minLength={10} pattern="[0-9+\-\s()]*" placeholder="Include the country code" value={f.mobile_number} onChange={set('mobile_number')} />
              )}
            </FormField>

            <FormField id="contact-company" label="Company" optional>
              {controlProps => (
                <input {...controlProps} id="contact-company" name="company" maxLength={120} autoComplete="organization" value={f.company} onChange={set('company')} />
              )}
            </FormField>

            <div className="field field--wide">
              <FormField id="contact-service" label="What do you need?" optional>
                {controlProps => (
                  <div className="select-wrap">
                    <select {...controlProps} id="contact-service" name="service" value={f.service} onChange={set('service')}>
                      <option value="">What do you need?</option>
                      {SERVICES.map(([, title]) => <option key={title} value={title}>{title}</option>)}
                      <option value="Something else">Something else</option>
                    </select>
                  </div>
                )}
              </FormField>
            </div>

            <div className="field field--wide">
              <FormField id="contact-message" label="Tell us about your project" error={errors.message}>
                {controlProps => (
                  <textarea {...controlProps} id="contact-message" name="message" required rows={6} maxLength={2000} placeholder="What are you building, and what do you need from us?" value={f.message} onChange={set('message')} />
                )}
              </FormField>
            </div>
          </div>

          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
          <button className="btn contact-submit" type="submit" disabled={s === 'sending'}>
            {s === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div
            ref={statusRef}
            className={`contact-status${s === 'sent' ? ' contact-status--success' : s === 'error' || s === 'limit' ? ' contact-status--error' : ''}`}
            role={s === 'error' || s === 'limit' ? 'alert' : 'status'}
            aria-live="polite"
            tabIndex={-1}
          >
            {statusMessage && s === 'sent' && (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></svg>
            )}
            {statusMessage}
          </div>
        </form>
      </div>
    </section>
  )
}
