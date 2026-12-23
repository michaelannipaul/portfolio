import { useState } from 'react'
import { profile } from '../data/portfolio'
import {
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconSend,
} from './Icons'

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || ''

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.'
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(form.subject.trim())
      const body = encodeURIComponent(
        `Hi Aniruddha,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
      )
      const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus({
        state: 'fallback',
        message: 'Opening your email app with this message draft.',
        mailto: mailtoUrl,
      })
      window.location.href = mailtoUrl
      return
    }

    setStatus({ state: 'loading', message: 'Sending message...' })
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setForm({ name: '', email: '', subject: '', message: '' })
      setStatus({
        state: 'success',
        message: 'Thanks for reaching out—your message has been sent.',
      })
    } catch {
      setStatus({
        state: 'error',
        message: `Could not send right now. Please email ${profile.email} directly.`,
      })
    }
  }

  return (
    <section id="contact" className="section">
      <div className="section-head">
        <p className="eyebrow">Contact</p>
        <h2>Get in Touch</h2>
      </div>

      <div className="contact-grid">
        <div className="card contact-info">
          <h3>Open to collaborations &amp; internships</h3>
          <p className="contact-lead">
            Reach out for backend, ML, or full-stack internships, hackathons, or technical collaborations.
          </p>

          <div className="email-box">
            <span className="email-label with-icon">
              <IconMail width={13} height={13} />
              <span>Direct email</span>
            </span>
            <a className="email-address inline-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="project-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={copyEmail}>
                {copied ? <IconCheck width={14} height={14} /> : <IconCopy width={14} height={14} />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
              <a className="btn btn-secondary btn-sm" href={`mailto:${profile.email}`}>
                <IconMail width={14} height={14} />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          <div className="contact-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <IconGitHub width={15} height={15} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <IconLinkedIn width={15} height={15} />
              <span>LinkedIn</span>
            </a>
          </div>
          <p className="contact-loc with-icon">
            <IconMapPin width={14} height={14} />
            <span>{profile.location}</span>
          </p>
        </div>

        <form className="card contact-form" onSubmit={onSubmit} noValidate>
          <div className="form-row">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={updateField('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && <span id="err-name" className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={updateField('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && <span id="err-email" className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={updateField('subject')}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'err-subject' : undefined}
            />
            {errors.subject && <span id="err-subject" className="field-error">{errors.subject}</span>}
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={updateField('message')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'err-message' : undefined}
            />
            {errors.message && <span id="err-message" className="field-error">{errors.message}</span>}
          </div>

          <div className="form-foot">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.state === 'loading'}
            >
              <IconSend width={15} height={15} />
              <span>{status.state === 'loading' ? 'Sending...' : 'Send Message'}</span>
            </button>

            {status.message && (
              <p className={`form-status ${status.state}`} role="status">
                {status.message}{' '}
                {status.mailto && (
                  <a href={status.mailto} className="inline-link">
                    Open email app ↗
                  </a>
                )}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
