import { motion } from 'framer-motion'
import { fadeInUpHeading } from '../lib/motion'

const titleSizes = {
  lg: 'text-[clamp(2.5rem,6vw,5rem)] leading-[1.02]',
  md: 'text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]',
}

/**
 * Eyebrow label, serif heading, gold rule and optional intro copy — the block
 * that opens most sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  size = 'lg',
  tone = 'dark',
  divider = true,
  className = '',
  descriptionClassName = 'max-w-2xl',
  animate = true,
}) {
  const titleTone = tone === 'light' ? 'text-white' : 'text-navy'
  const descTone = tone === 'light' ? 'text-white/60' : 'text-ink-dim'

  const content = (
    <>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={`mt-6 max-w-4xl heading-serif font-light tracking-tight ${titleSizes[size]} ${titleTone}`}
      >
        {title}
      </h2>
      {divider && <div className="mt-8 h-px w-24 bg-gold" />}
      {description && (
        <p className={`mt-8 text-lg leading-relaxed ${descTone} ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </>
  )

  if (!animate) {
    return <div className={className}>{content}</div>
  }

  return (
    <motion.div {...fadeInUpHeading()} className={className}>
      {content}
    </motion.div>
  )
}
