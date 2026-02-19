import { useState } from 'react'
import Layout from '../components/Layout'
import '../styles/Contact.css'
import emailjs from '@emailjs/browser'

const SUCCESS_MESSAGE = 'Thank you for reaching out. Your message has been sent successfully.'
const FAILURE_MESSAGE = 'Something went wrong while sending your message. Please try again later.'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
    setStatus(null)
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!validateEmail(form.email)) next.email = 'Please enter a valid email'
    if (!form.subject.trim()) next.subject = 'Subject is required'
    if (!form.message.trim()) next.message = 'Message is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  if (!validate()) return

  setLoading(true)
  setStatus(null)

  try {
    // 1️⃣ Mail to YOU (admin)
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )

    // 2️⃣ Auto-reply mail to USER
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )

    setStatus({ type: 'success', text: SUCCESS_MESSAGE })
    setForm(initialForm)
    setErrors({})
  } catch (error) {
    console.error('EmailJS error:', error)
    setStatus({ type: 'error', text: FAILURE_MESSAGE })
  } finally {
    setLoading(false)
  }
}

  return (
    <Layout>
      <main className="contact-page">
        <div className="contact-layout">
          <div className="contact-left">
            <div className="contact-inner">
              <h1 className="contact-title">Contact</h1>

              <div className="contact-card">
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  disabled={loading}
                  className={errors.name ? 'input-error' : ''}
                  autoComplete="name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={loading}
                  className={errors.email ? 'input-error' : ''}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  disabled={loading}
                  className={errors.subject ? 'input-error' : ''}
                  autoComplete="off"
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  disabled={loading}
                  className={errors.message ? 'input-error' : ''}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              {status && (
                <div className={`form-status form-status--${status.type}`} role="alert">
                  {status.text}
                </div>
              )}

              <button type="submit" className="contact-submit" disabled={loading}>
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
            </div>
          </div>
          <div className="contact-right">
            <img
              src="/contact.svg"
              alt="Contact"
              className="contact-image"
            />
          </div>
        </div>
      </main>
    </Layout>
  )
}
