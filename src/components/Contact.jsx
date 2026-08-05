import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react'
import LinkedInIcon from './LinkedInIcon'

const FIRM_EMAIL = 'info@mundiaandmudhara.com'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'success' | 'error'
  const resetTimer = useRef(null)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Inquiry: ${form.subject || 'Legal Services'} — ${form.name}`
    const body = `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    const mailtoUrl = `mailto:${FIRM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    try {
      window.location.href = mailtoUrl
    } catch (err) {
      // Some browsers/environments throw when no mail handler is registered.
      // Surface the failure instead of pretending the message was sent.
      console.error('Failed to open mail client for contact form', err)
      setStatus('error')
      return
    }

    setStatus('success')
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => {
      setStatus('idle')
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream text-ink">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-white" />

      <div className="relative z-10 mx-auto max-w-[1480px] px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Get In Touch
              </span>
              <h2 className="mt-6 heading-serif text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.02] tracking-tight text-navy">
                Let us help you navigate your legal challenges
              </h2>
              <div className="mt-8 h-px w-24 bg-gold" />
              <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-dim">
                Reach out to discuss your legal needs. Our team is ready to provide the guidance and representation you require.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-12 space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    6 Mold Crescent, Kensington<br />Harare, Zimbabwe
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">Phone</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    <a href="tel:+263774706766" className="link-underline">+263 77 470 6766</a><br />
                    <a href="tel:+263242700755" className="link-underline">+263 (242) 700 755</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">Email</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    <a href="mailto:info@mundiaandmudhara.com" className="link-underline">info@mundiaandmudhara.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">Office Hours</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    Monday – Friday: 8:00 AM – 5:00 PM<br />
                    Saturday – Sunday: By appointment
                  </p>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/showcase/mundia-and-mudhara-legal-practitioners/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-gold link-underline"
              >
                <LinkedInIcon size={16} />
                Connect on LinkedIn
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 border border-border-light md:p-10 lg:p-12"
          >
            <h3 className="heading-serif text-2xl font-medium text-navy">Send Us a Message</h3>
            <p className="mt-2 text-sm text-ink-dim">We'll respond within one business day.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint mb-2 block">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint mb-2 block">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="What can we help you with?"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint mb-2 block">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="input-field resize-none"
                  placeholder="Tell us about your legal matter..."
                />
              </div>
              <button
                type="submit"
                disabled={status === 'success'}
                className="btn-gold w-full justify-center disabled:opacity-70"
              >
                {status === 'success' ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Opening your email client...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {status === 'error' && (
                <p
                  role="alert"
                  className="flex items-start gap-2 text-sm text-red-600"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>
                    We couldn&apos;t open your email client. Please email us
                    directly at{' '}
                    <a href={`mailto:${FIRM_EMAIL}`} className="link-underline font-medium">
                      {FIRM_EMAIL}
                    </a>
                    .
                  </span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
