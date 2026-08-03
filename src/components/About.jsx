import { motion } from 'framer-motion'

const values = [
  {
    number: '01',
    title: 'Exceptional Service',
    desc: 'We take great care to provide our clients with exceptional, customised and innovative legal solutions tailored to their specific needs.',
  },
  {
    number: '02',
    title: 'Deep Expertise',
    desc: 'Our lawyers have vast experience in the practice of law, commerce, non-governmental organisations, government and human rights.',
  },
  {
    number: '03',
    title: 'Trusted Relationships',
    desc: 'We take the time to build truly meaningful and lasting relationships so that we fully understand you and your needs, with your best interests at the core.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-cream text-ink">
      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Our Firm</span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 heading-serif text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.05] tracking-tight text-navy"
            >
              A full-service commercial and corporate law firm
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-end"
          >
            <p className="text-lg leading-relaxed text-ink-dim md:text-xl">
              Mundia &amp; Mudhara is a law firm that provides top-level legal services to clients in Zimbabwe and abroad. As a firm, we take great care to provide our clients with exceptional, customised and innovative solutions. Our lawyers have vast experience in the practice of law, commerce, non-governmental organisations, government and human rights.
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-dim">
              In September 2020, the firm joined the Baker Tilly Zimbabwe network, enhancing its capacity to deliver integrated advisory services across the SADC region. With a team of experienced partners and associates, Mundia &amp; Mudhara supports both local and regional clients from its offices in Kensington, Harare.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-px border border-border-light bg-border-light sm:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={v.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-cream-light p-8 transition-colors duration-500 hover:bg-navy"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-gold transition-colors">
                {v.number}
              </span>
              <h3 className="mt-6 heading-serif text-2xl font-medium text-navy transition-colors group-hover:text-white">
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim transition-colors group-hover:text-white/75">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex flex-col items-center justify-center gap-8 border border-gold/30 bg-white p-10 text-center md:flex-row md:justify-between md:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Network Membership</p>
            <p className="mt-2 heading-serif text-2xl font-medium text-navy">Baker Tilly Zimbabwe</p>
            <p className="mt-1 text-sm text-ink-dim">Member since September 2020</p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-dim">
            As a Baker Tilly network member, we deliver integrated advisory services across the SADC region, connecting our clients to a global network of expertise.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
