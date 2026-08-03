import { motion } from 'framer-motion'
import {
  Building2,
  Scale,
  FileCheck,
  TrendingDown,
  Users,
  Lightbulb,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'

const practiceAreas = [
  {
    icon: Building2,
    title: 'Corporate & Commercial Law',
    desc: 'Mergers and acquisitions, corporate governance, commercial contracts, joint ventures, and company secretarial services for businesses of all sizes.',
  },
  {
    icon: Scale,
    title: 'Dispute Resolution',
    desc: 'Representation in civil and commercial litigation, arbitration, mediation, and alternative dispute resolution forums across all courts in Zimbabwe.',
  },
  {
    icon: FileCheck,
    title: 'Conveyancing & Notarial Practice',
    desc: 'Property transfers, bond registrations, notarial deeds, servitudes, and all aspects of real estate and conveyancing transactions.',
  },
  {
    icon: TrendingDown,
    title: 'Insolvency & Liquidation',
    desc: 'Corporate rescue, liquidation, judicial management, debt recovery, and restructuring advisory for distressed businesses and creditors.',
  },
  {
    icon: Users,
    title: 'Employment Law',
    desc: 'Employment contracts, labour disputes, disciplinary proceedings, retrenchment advisory, and compliance with Zimbabwean labour legislation.',
  },
  {
    icon: Lightbulb,
    title: 'Intellectual Property',
    desc: 'Trademark and patent registrations, IP licensing, copyright protection, and enforcement of intellectual property rights across jurisdictions.',
  },
  {
    icon: ShieldCheck,
    title: 'Regulatory Compliance',
    desc: 'Advisory on regulatory frameworks, data privacy, cyber security compliance, and statutory compliance across regulated industries.',
  },
  {
    icon: ArrowUpRight,
    title: 'Estate Planning & Wills',
    desc: 'Will drafting, deceased estate administration, trust formation, and succession planning to protect and transfer wealth across generations.',
  },
]

export default function Services() {
  return (
    <section id="practice-areas" className="section-padding relative overflow-hidden bg-white text-ink">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1480px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            What We Do
          </span>
          <h2 className="mt-6 max-w-4xl heading-serif text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.02] tracking-tight text-navy">
            Practice Areas
          </h2>
          <div className="mt-8 h-px w-24 bg-gold" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-dim">
            We offer a comprehensive range of legal services, adapting our practice to the dynamic business environment in Zimbabwe and the broader SADC region.
          </p>
        </motion.div>

        <div className="grid gap-px border border-border-light bg-border-light sm:grid-cols-2 lg:grid-cols-4">
          {practiceAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="card-practice group"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <area.icon size={22} />
              </div>
              <h3 className="heading-serif text-xl font-medium text-navy">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                {area.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
