export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

/**
 * Scroll-triggered fade/slide-up reveal props for a `motion` element.
 */
export function fadeInUp({
  y = 30,
  delay = 0,
  duration = 0.6,
  margin,
  ease = EASE_OUT_EXPO,
} = {}) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: margin ? { once: true, margin } : { once: true },
    transition: { duration, delay, ...(ease ? { ease } : {}) },
  }
}

/**
 * Reveal props for the eyebrow/heading block that opens a section.
 */
export function fadeInUpHeading({ delay = 0 } = {}) {
  return fadeInUp({ delay, duration: 0.7, margin: '-80px' })
}

/**
 * Reveal props for cards in a grid, staggered by their index.
 */
export function fadeInUpCard(index, { duration = 0.6, stagger = 0.1 } = {}) {
  return fadeInUp({ delay: index * stagger, duration, margin: '-50px' })
}

/**
 * Fade/slide-up props that play on mount instead of on scroll.
 */
export function fadeInUpOnMount({ y = 30, delay = 0, duration = 0.8, ease } = {}) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ...(ease ? { ease } : {}) },
  }
}
