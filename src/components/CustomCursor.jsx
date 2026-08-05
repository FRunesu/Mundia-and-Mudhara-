import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const DOT_SPRING = { damping: 25, stiffness: 400, mass: 0.3 }
const RING_SPRING = { damping: 30, stiffness: 200, mass: 0.5 }
const CURSOR_BASE = 'fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9998]'

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const x = useSpring(cursorX, DOT_SPRING)
  const y = useSpring(cursorY, DOT_SPRING)
  const ringX = useSpring(cursorX, RING_SPRING)
  const ringY = useSpring(cursorY, RING_SPRING)

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 8)
      cursorY.set(e.clientY - 8)
      setHidden(false)
    }

    const checkHover = (e) => {
      const el = e.target
      if (!el) return
      const interactive = el.closest('a, button, input, textarea, [data-cursor]')
      setHovering(!!interactive)
    }

    const handleLeave = () => setHidden(true)

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', checkHover)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', checkHover)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Main dot */}
      <motion.div
        style={{ x, y }}
        animate={{
          scale: hovering ? 0.5 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
        className={`${CURSOR_BASE} bg-ink mix-blend-difference`}
      />

      {/* Outer ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.8 : 1,
          opacity: hidden ? 0 : 0.5,
        }}
        transition={{ duration: 0.2 }}
        className={`${CURSOR_BASE} border border-ink`}
      />
    </>
  )
}
