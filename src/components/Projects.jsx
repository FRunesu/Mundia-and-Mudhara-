import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import IconFrame from './IconFrame'
import IconLink from './IconLink'
import LinkedInIcon from './LinkedInIcon'
import SectionHeading from './SectionHeading'
import { fadeInUp, fadeInUpCard } from '../lib/motion'
import { FIRM_EMAIL, FIRM_LINKEDIN } from '../lib/siteConfig'

const team = [
  {
    name: 'Dickson Mundia',
    role: 'Partner',
    bio: 'Partner at Mundia & Mudhara Legal Practitioners and member of the Baker Tilly Zimbabwe network. Extensive experience in corporate and commercial law.',
    focus: ['Corporate Law', 'Commercial Law', 'Advisory Services'],
    linkedin: FIRM_LINKEDIN,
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
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our People"
          title="Meet the team"
          description="Our lawyers have vast experience in the practice of law, commerce, non-governmental organisations, government and human rights."
          className="mb-16 md:mb-24"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              {...fadeInUpCard(i)}
              className="card-team group p-8"
            >
              <IconFrame size={20} className="mb-6 bg-cream">
                <span className="heading-serif text-3xl font-light text-gold">
                  {member.name.charAt(0)}
                </span>
              </IconFrame>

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
                <IconLink href={member.linkedin} label={`${member.name} on LinkedIn`}>
                  <LinkedInIcon size={16} />
                </IconLink>
                <IconLink href={`mailto:${FIRM_EMAIL}`} label={`Email ${member.name}`}>
                  <Mail size={16} />
                </IconLink>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeInUp({ y: 20, delay: 0.2, ease: null })}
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
