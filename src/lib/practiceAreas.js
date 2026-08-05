import {
  ArrowUpRight,
  Building2,
  FileCheck,
  Lightbulb,
  Scale,
  ShieldCheck,
  TrendingDown,
  Users,
} from 'lucide-react'

export const PRACTICE_AREAS = [
  {
    icon: Building2,
    title: 'Corporate & Commercial Law',
    desc: 'Mergers and acquisitions, corporate governance, commercial contracts, joint ventures, and company secretarial services for businesses of all sizes.',
    inFooter: true,
  },
  {
    icon: Scale,
    title: 'Dispute Resolution',
    desc: 'Representation in civil and commercial litigation, arbitration, mediation, and alternative dispute resolution forums across all courts in Zimbabwe.',
    inFooter: true,
  },
  {
    icon: FileCheck,
    title: 'Conveyancing & Notarial Practice',
    desc: 'Property transfers, bond registrations, notarial deeds, servitudes, and all aspects of real estate and conveyancing transactions.',
    inFooter: true,
  },
  {
    icon: TrendingDown,
    title: 'Insolvency & Liquidation',
    desc: 'Corporate rescue, liquidation, judicial management, debt recovery, and restructuring advisory for distressed businesses and creditors.',
    inFooter: true,
  },
  {
    icon: Users,
    title: 'Employment Law',
    desc: 'Employment contracts, labour disputes, disciplinary proceedings, retrenchment advisory, and compliance with Zimbabwean labour legislation.',
    inFooter: true,
  },
  {
    icon: Lightbulb,
    title: 'Intellectual Property',
    desc: 'Trademark and patent registrations, IP licensing, copyright protection, and enforcement of intellectual property rights across jurisdictions.',
    inFooter: true,
  },
  {
    icon: ShieldCheck,
    title: 'Regulatory Compliance',
    desc: 'Advisory on regulatory frameworks, data privacy, cyber security compliance, and statutory compliance across regulated industries.',
    inFooter: true,
  },
  {
    icon: ArrowUpRight,
    title: 'Estate Planning & Wills',
    desc: 'Will drafting, deceased estate administration, trust formation, and succession planning to protect and transfer wealth across generations.',
    inFooter: false,
  },
]

export const FOOTER_PRACTICE_AREAS = PRACTICE_AREAS.filter((area) => area.inFooter).map(
  (area) => area.title,
)
