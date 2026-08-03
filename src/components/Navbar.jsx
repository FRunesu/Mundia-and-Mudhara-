import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Team', href: '#team' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1480px] items-center justify-between px-6 md:px-12 lg:px-20">
          <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center border border-gold text-gold">
              <span className="heading-serif text-lg font-medium">M</span>
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="heading-serif text-base font-medium tracking-tight text-white">
                Mundia &amp; Mudhara
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                Legal Practitioners
              </span>
            </span>
          </a>

          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link text-white/80 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-gold-dark lg:inline-flex"
            >
              Consultation
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-gold lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy text-white lg:hidden"
          >
            <div className="flex flex-col px-6 pt-28 pb-10">
              <div className="space-y-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.06, duration: 0.4 }}
                    className="block border-b border-white/10 py-4"
                  >
                    <span className="heading-serif text-3xl font-light text-white">
                      {item.label}
                    </span>
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 space-y-4"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-gold">Contact</p>
                <p className="text-sm text-white/60">
                  6 Mold Crescent, Kensington, Harare
                </p>
                <p className="text-sm text-white/60">+263 77 470 6766</p>
                <p className="text-sm text-white/60">info@mundiaandmudhara.com</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
