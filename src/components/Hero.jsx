import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { EASE_OUT_EXPO, fadeInUpOnMount } from '../lib/motion'

const stats = [
  { value: 'Full', label: 'Service Law Firm' },
  { value: '2020', label: 'Baker Tilly Member' },
  { value: 'SADC', label: 'Regional Reach' },
  { value: 'Trusted', label: 'Legal Partner', hiddenOnMobile: true },
]

export default function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2400&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/65 to-navy/90" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-navy to-transparent" />

      <motion.div style={{ y, opacity }} className="relative z-10 flex min-h-screen flex-col justify-between px-6 pb-12 pt-24 md:px-12 lg:px-20">
        <div className="container-wide flex flex-1 flex-col justify-center w-full">
          <motion.div
            {...fadeInUpOnMount({ y: 20, delay: 0.2 })}
            className="flex items-center gap-4"
          >
            <span className="h-px w-12 bg-gold" />
            <span className="eyebrow">
              Legal Practitioners · Harare, Zimbabwe
            </span>
          </motion.div>

          <motion.h1
            {...fadeInUpOnMount({ y: 40, delay: 0.3, duration: 1, ease: EASE_OUT_EXPO })}
            className="mt-8 max-w-5xl heading-serif text-[clamp(2.8rem,7vw,6rem)] font-light leading-[1.02] tracking-tight text-white text-balance"
          >
            Exceptional legal solutions for clients in Zimbabwe and abroad
          </motion.h1>

          <motion.p
            {...fadeInUpOnMount({ delay: 0.5 })}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            Mundia &amp; Mudhara is a full-service commercial and corporate law firm providing customised, innovative legal services. As a Baker Tilly network member, we deliver integrated advisory solutions across the SADC region.
          </motion.p>

          <motion.div
            {...fadeInUpOnMount({ delay: 0.7 })}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-gold">
              <span>Get in Touch</span>
              <ArrowRight size={16} />
            </a>
            <a href="#practice-areas" className="btn-outline-light">
              <span>Our Practice Areas</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="container-wide w-full"
        >
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.value} className={stat.hiddenOnMobile ? 'hidden md:block' : undefined}>
                <p className="heading-serif text-4xl font-light text-gold">{stat.value}</p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
