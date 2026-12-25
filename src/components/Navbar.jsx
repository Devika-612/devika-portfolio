import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Experience', path: '/projects#experience' },
  { name: 'Leadership & Achievements', path: '/leadership' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 px-8 sm:px-14 lg:px-24 xl:px-32 py-8">
        <div className="max-w-[1600px] mx-auto flex justify-between items-center">

          {/* Brand */}
          <Link to="/" className="flex flex-col gap-1">
            <span className="text-2xl font-medium tracking-wide text-[#F7F4FF]">
              Devika P S<span className="text-[#B9A0F5]">.</span>
            </span>

            <span className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#A8A1B5]">
              Data Analyst · Developer
            </span>
          </Link>

          {/* Minimal Menu Icon */}
          <button
            onClick={() => setMenuOpen(true)}
            className="group flex flex-col items-end justify-center gap-[7px] p-3"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="w-10 h-[2px] bg-[#D9C9FF] transition-all duration-300 group-hover:w-12 group-hover:shadow-[0_0_10px_rgba(185,160,245,0.7)]" />
            <span className="w-7 h-[2px] bg-[#B9A0F5] transition-all duration-300 group-hover:w-12 group-hover:shadow-[0_0_10px_rgba(185,160,245,0.7)]" />
            <span className="w-10 h-[2px] bg-[#D9C9FF] transition-all duration-300 group-hover:w-12 group-hover:shadow-[0_0_10px_rgba(185,160,245,0.7)]" />
          </button>

        </div>
      </header>

      {/* Full Screen Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#15111F] flex flex-col justify-center px-8 sm:px-14 lg:px-24 xl:px-32 py-24 overflow-y-auto"
          >

            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B6ED5]/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B9A0F5]/[0.06] blur-[120px] rounded-full pointer-events-none" />

            {/* Explore */}
            <div className="absolute top-8 left-8 sm:left-14 lg:left-24 text-xs tracking-[0.25em] uppercase text-[#A8A1B5]">
              Explore
            </div>

            {/* Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-8 right-8 sm:right-14 lg:right-24 text-[#D9C9FF] hover:text-white hover:rotate-90 transition-all duration-300"
              aria-label="Close navigation menu"
            >
              <X size={30} strokeWidth={1.5} />
            </button>

            {/* Navigation Links */}
            <nav className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-3 max-w-5xl mx-auto w-full">

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between border-b border-white/10 py-3 md:py-4"
                  >
                    <span className="text-2xl md:text-3xl font-light text-[#F7F4FF] group-hover:text-[#B9A0F5] group-hover:translate-x-2 transition-all duration-300">
                      {link.name}
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="text-[#8B6ED5] opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </motion.div>
              ))}

            </nav>

            {/* Footer */}
            <div className="absolute bottom-8 left-8 sm:left-14 lg:left-24 text-xs tracking-widest text-[#A8A1B5]">
              © 2026 · DEVIKA P S
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar