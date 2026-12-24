import { useState } from 'react'
import { profile } from '../data/portfolio.js'

const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || form.message.trim().length < 10) {
      setStatus('Please enter your name and a message of at least 10 characters.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + profile.email, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: 'New portfolio enquiry', _captcha: 'false' }),
      })
      const result = await response.json()
      if (!response.ok || result.success === false || result.success === 'false') throw new Error('Unable to send')
      setStatus('Message sent. Thank you for getting in touch.')
      setForm(emptyForm)
    } catch {
      setStatus('Unable to send your message. Please email me directly using the address listed here.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container split">
        <div>
          <p className="section-label">Contact</p>
          <h2>Let’s talk.</h2>
          <p className="contact-intro">Open to frontend, React and web development opportunities. Available to join immediately.</p>
          <div className="contact-details">
            <a href={'mailto:' + profile.email}>{profile.email} ↗</a>
            <a href={'tel:' + profile.phoneRaw}>{profile.phone}</a>
            <span>{profile.location}</span>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="4" minLength={10} value={form.message} onChange={handleChange} required />
          <button className="button primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message ↗'}</button>
          {status && <p role="status" className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
