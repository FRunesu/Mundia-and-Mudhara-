import { motion } from 'framer-motion'
import IconFrame from './IconFrame'
import SectionHeading from './SectionHeading'
import { fadeInUpCard } from '../lib/motion'
import { PRACTICE_AREAS } from '../lib/practiceAreas'

export default function Services() {
  return (
    <section id="practice-areas" className="section-padding relative overflow-hidden bg-white text-ink">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative z-10 container-wide">
        <SectionHeading
          eyebrow="What We Do"
          title="Practice Areas"
          description="We offer a comprehensive range of legal services, adapting our practice to the dynamic business environment in Zimbabwe and the broader SADC region."
          className="mb-16 md:mb-24"
        />

        <div className="grid gap-px border border-border-light bg-border-light sm:grid-cols-2 lg:grid-cols-4">
          {PRACTICE_AREAS.map((area, i) => (
            <motion.div
              key={area.title}
              {...fadeInUpCard(i, { stagger: 0.06 })}
              className="card-practice group"
            >
              <IconFrame
                size={12}
                className="mb-6 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white"
              >
                <area.icon size={22} />
              </IconFrame>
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
