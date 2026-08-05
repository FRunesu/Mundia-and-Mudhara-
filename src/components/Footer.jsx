import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react'
import IconLink from './IconLink'
import LinkedInIcon from './LinkedInIcon'
import { FOOTER_PRACTICE_AREAS } from '../lib/practiceAreas'
import {
  FIRM_ADDRESS,
  FIRM_EMAIL,
  FIRM_LINKEDIN,
  FIRM_PHONES,
  NAV_ITEMS,
} from '../lib/siteConfig'

function ColumnHeading({ children }) {
  return (
    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{children}</p>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-wide px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <h3 className="heading-serif text-2xl font-medium tracking-tight text-white">
              Mundia &amp; Mudhara
            </h3>
            <p className="mt-1 text-sm tracking-[0.14em] uppercase text-gold">
              Legal Practitioners
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              A full-service commercial and corporate law firm providing exceptional, customised and innovative legal solutions to clients in Zimbabwe and abroad.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-gold-bright">
              Baker Tilly Network Member
            </p>
          </div>

          <div>
            <ColumnHeading>Navigation</ColumnHeading>
            <nav className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-white/60 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <ColumnHeading>Practice Areas</ColumnHeading>
            <ul className="space-y-3">
              {FOOTER_PRACTICE_AREAS.map((area) => (
                <li key={area} className="text-sm text-white/60">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Contact</ColumnHeading>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{FIRM_ADDRESS.oneLine}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{FIRM_PHONES[0].label}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${FIRM_EMAIL}`} className="transition-colors hover:text-white">
                  {FIRM_EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <IconLink href={FIRM_LINKEDIN} label="LinkedIn" size={10} tone="dark">
                <LinkedInIcon size={18} />
              </IconLink>
              <IconLink href="#home" label="Back to top" size={10} tone="dark">
                <ArrowUp size={18} />
              </IconLink>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Mundia &amp; Mudhara Legal Practitioners. All rights reserved.</p>
          <p>Registered with the Law Society of Zimbabwe</p>
        </div>
      </div>
    </footer>
  )
}
