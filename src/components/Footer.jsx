import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react'
import LinkedInIcon from './LinkedInIcon'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Team', href: '#team' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

const practiceAreas = [
  'Corporate & Commercial Law',
  'Dispute Resolution',
  'Conveyancing & Notarial Practice',
  'Insolvency & Liquidation',
  'Employment Law',
  'Intellectual Property',
  'Regulatory Compliance',
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-20 py-16 md:py-20">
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
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Navigation</p>
            <nav className="space-y-3">
              {navItems.map((item) => (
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
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Practice Areas</p>
            <ul className="space-y-3">
              {practiceAreas.map((area) => (
                <li key={area} className="text-sm text-white/60">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>6 Mold Crescent, Kensington, Harare, Zimbabwe</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>+263 77 470 6766</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href="mailto:info@mundiaandmudhara.com" className="transition-colors hover:text-white">
                  info@mundiaandmudhara.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/showcase/mundia-and-mudhara-legal-practitioners/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center border border-white/15 text-white/70 transition-all hover:border-gold hover:text-gold"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="#home"
                className="grid h-10 w-10 place-items-center border border-white/15 text-white/70 transition-all hover:border-gold hover:text-gold"
                aria-label="Back to top"
              >
                <ArrowUp size={18} />
              </a>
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
