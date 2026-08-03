import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import LinkedInIcon from './LinkedInIcon'

const team = [
  {
    name: 'Dickson Mundia',
    role: 'Partner',
    bio: 'Partner at Mundia & Mudhara Legal Practitioners and member of the Baker Tilly Zimbabwe network. Extensive experience in corporate and commercial law.',
    focus: ['Corporate Law', 'Commercial Law', 'Advisory Services'],
    linkedin: 'https://www.linkedin.com/showcase/mundia-and-mudhara-legal-practitioners/',
  },
  {
    name: 'Blessing Tafadzwa Mudhara',
    role: 'Partner',
    bio: 'Corporate, Commercial and Property Lawyer at Mundia & Mudhara Legal Practitioners. Partner since August 2012 with over a decade of practice experience.',
    focus: ['Corporate & Commercial', 'Property Law', 'Conveyancing'],
    linkedin: 'https://www.linkedin.com/in/blessing-tafadzwa-mudhara-92867647',
  },
  {
    name: 'Tinaye Tara Mwenje',
    role: 'Associate',
    bio: 'Dedicated and passionate lawyer with a particular interest in International Trade Law and International Business Transactions.',
    focus: ['International Trade Law', 'Commercial Litigation', 'Civil Litigation'],
    linkedin: 'https://www.linkedin.com/in/tinaye-tara-mwenje-550153308',
  },
]

export default function Projects() {
  return (
    <section id="team" className="section-padding relative overflow-hidden bg-cream text-ink">
      <div className="mx-auto max-w-[1480px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Our People
          </span>
          <h2 className="mt-6 max-w-4xl heading-serif text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.02] tracking-tight text-navy">
            Meet the team
          </h2>
          <div className="mt-8 h-px w-24 bg-gold" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-dim">
            Our lawyers have vast experience in the practice of law, commerce, non-governmental organisations, government and human rights.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="card-team group p-8"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center border border-gold/30 bg-cream">
                <span className="heading-serif text-3xl font-light text-gold">
                  {member.name.charAt(0)}
                </span>
              </div>

              <h3 className="heading-serif text-2xl font-medium text-navy">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                {member.role}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-ink-dim">
                {member.bio}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {member.focus.map((area) => (
                  <span
                    key={area}
                    className="border border-border-light px-3 py-1 text-xs text-ink-dim"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-border-light pt-6">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center border border-border-light text-ink-dim transition-all hover:border-gold hover:text-gold"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <LinkedInIcon size={16} />
                </a>
                <a
                  href="mailto:info@mundiaandmudhara.com"
                  className="flex h-9 w-9 items-center justify-center border border-border-light text-ink-dim transition-all hover:border-gold hover:text-gold"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 border border-gold/30 bg-white p-8 text-center md:p-10"
        >
          <p className="heading-serif text-xl font-light text-navy">
            We are always interested in connecting with talented legal professionals.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold link-underline"
          >
            Get in touch with our team
          </a>
        </motion.div>
      </div>
    </section>
  )
}
