import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react'
import IconFrame from './IconFrame'
import LinkedInIcon from './LinkedInIcon'
import SectionHeading from './SectionHeading'
import { fadeInUp } from '../lib/motion'
import {
  FIRM_ADDRESS,
  FIRM_EMAIL,
  FIRM_LINKEDIN,
  FIRM_PHONES,
} from '../lib/siteConfig'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    content: (
      <>
        {FIRM_ADDRESS.street}
        <br />
        {FIRM_ADDRESS.city}
      </>
    ),
  },
  {
    icon: Phone,
    label: 'Phone',
    content: FIRM_PHONES.map((phone, i) => (
      <span key={phone.href}>
        {i > 0 && <br />}
        <a href={phone.href} className="link-underline">
          {phone.label}
        </a>
      </span>
    )),
  },
  {
    icon: Mail,
    label: 'Email',
    content: (
      <a href={`mailto:${FIRM_EMAIL}`} className="link-underline">
        {FIRM_EMAIL}
      </a>
    ),
  },
  {
    icon: Clock,
    label: 'Office Hours',
    content: (
      <>
        Monday – Friday: 8:00 AM – 5:00 PM
        <br />
        Saturday – Sunday: By appointment
      </>
    ),
  },
]

const formFields = [
  { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Your name' },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'your.email@example.com',
  },
  {
    name: 'subject',
    label: 'Subject',
    type: 'text',
    required: false,
    placeholder: 'What can we help you with?',
  },
  {
    name: 'message',
    label: 'Message',
    multiline: true,
    required: true,
    placeholder: 'Tell us about your legal matter...',
  },
]

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Inquiry: ${form.subject || 'Legal Services'} — ${form.name}`
    const body = `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    const mailtoUrl = `mailto:${FIRM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm(EMPTY_FORM)
    }, 3000)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream text-ink">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-white" />

      <div className="relative z-10 container-wide px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Let us help you navigate your legal challenges"
              description="Reach out to discuss your legal needs. Our team is ready to provide the guidance and representation you require."
              size="md"
              descriptionClassName="max-w-md"
            />

            <motion.div
              {...fadeInUp({ y: 20, delay: 0.2, ease: null })}
              className="mt-12 space-y-6"
            >
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-4">
                  <IconFrame size={11} className="shrink-0 text-gold">
                    <detail.icon size={18} />
                  </IconFrame>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                      {detail.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{detail.content}</p>
                  </div>
                </div>
              ))}

              <a
                href={FIRM_LINKEDIN}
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
            {...fadeInUp({ duration: 0.5, margin: '-50px', ease: null })}
            className="bg-white p-8 border border-border-light md:p-10 lg:p-12"
          >
            <h3 className="heading-serif text-2xl font-medium text-navy">Send Us a Message</h3>
            <p className="mt-2 text-sm text-ink-dim">We'll respond within one business day.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {formFields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={`contact-${field.name}`} className="field-label">
                    {field.label}
                  </label>
                  {field.multiline ? (
                    <textarea
                      id={`contact-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={5}
                      value={form[field.name]}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <input
                      id={`contact-${field.name}`}
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      value={form[field.name]}
                      onChange={handleChange}
                      className="input-field"
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}
              <button
                type="submit"
                disabled={sent}
                className="btn-gold w-full justify-center disabled:opacity-70"
              >
                {sent ? (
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
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
