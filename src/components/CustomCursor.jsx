import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 400, mass: 0.3 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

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
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-ink pointer-events-none z-[9998] mix-blend-difference"
      />

      {/* Outer ring */}
      <motion.div
        style={{
          x: useSpring(cursorX, { damping: 30, stiffness: 200, mass: 0.5 }),
          y: useSpring(cursorY, { damping: 30, stiffness: 200, mass: 0.5 }),
        }}
        animate={{
          scale: hovering ? 1.8 : 1,
          opacity: hidden ? 0 : 0.5,
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 w-4 h-4 rounded-full border border-ink pointer-events-none z-[9998]"
      />
    </>
  )
}
