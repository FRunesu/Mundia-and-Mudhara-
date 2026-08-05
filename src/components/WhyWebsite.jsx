import { motion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'
import IconFrame from './IconFrame'
import SectionHeading from './SectionHeading'
import { fadeInUp, fadeInUpCard } from '../lib/motion'
import { FIRM_LINKEDIN_POSTS } from '../lib/siteConfig'

const insights = [
  {
    title: 'Choosing the Right Corporate Lawyers',
    excerpt: 'It was not raining when Noah built the ark and likewise when it comes to your company\u2019s legal preparedness you should not wait until you need it, to have it. The misjudgement that some business owners make is believing that lawyers are repair people who are called in only when things have to be fixed\u2026',
    category: 'Corporate Law',
    date: '2024',
    readTime: '5 min read',
  },
]

export default function WhyWebsite() {
  return (
    <section id="insights" className="section-padding relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 pattern-dots opacity-20" />

      <div className="relative z-10 container-wide">
        <SectionHeading
          eyebrow="Insights"
          title="Perspectives from our legal team"
          tone="light"
          className="mb-16"
        />

        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {insights.map((article, i) => (
            <motion.article
              key={article.title}
              {...fadeInUpCard(i)}
              className="group border border-white/10 p-8 transition-colors duration-500 hover:border-gold/40 md:p-12"
            >
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.16em] text-gold">
                <span>{article.category}</span>
                <span className="h-px w-6 bg-gold/40" />
                <span className="text-white/40">{article.date}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/40">{article.readTime}</span>
              </div>

              <h3 className="mt-6 heading-serif text-3xl font-light leading-tight text-white md:text-4xl">
                {article.title}
              </h3>

              <p className="mt-6 text-base leading-relaxed text-white/60">
                {article.excerpt}
              </p>

              <div className="mt-8 flex items-center gap-2 text-sm font-medium text-gold transition-colors">
                <span>Read more</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </div>
            </motion.article>
          ))}

          <motion.div
            {...fadeInUp({ delay: 0.15, margin: '-50px', ease: null })}
            className="flex flex-col justify-between border border-white/10 p-8 md:p-10"
          >
            <div>
              <IconFrame size={12} className="text-gold">
                <BookOpen size={22} />
              </IconFrame>
              <h3 className="mt-6 heading-serif text-2xl font-light text-white">
                Legal Insights &amp; Updates
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Our team regularly shares perspectives on corporate law, regulatory changes, and legal best practices affecting businesses in Zimbabwe and the SADC region.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-8">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">Stay Connected</p>
              <a
                href={FIRM_LINKEDIN_POSTS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold"
              >
                Follow us on LinkedIn for updates
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
