import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const SECTION_LINKS = [
  { label: 'Portfolio', hash: '#selected-portfolio' },
  { label: 'Studio', hash: '#studio' },
  { label: 'Services', hash: '#services' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    const el = document.querySelector(hash)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E1E3EB]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:px-12 md:py-5"
      >
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="text-lg font-bold tracking-tight text-[#171717] transition-opacity hover:opacity-80 md:text-xl"
        >
          zync socials<span className="text-[#2347D9]">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {SECTION_LINKS.map((link) => (
            <li key={link.hash}>
              <button
                type="button"
                onClick={() => handleSectionLink(link.hash)}
                className="text-sm font-medium text-[#171717] transition-colors hover:text-[#2347D9]"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/archive"
              className={`text-sm font-medium transition-colors hover:text-[#2347D9] ${
                location.pathname === '/archive' ? 'text-[#2347D9] font-semibold' : 'text-[#171717]'
              }`}
            >
              Creative Archive
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2347D9] md:px-5 md:py-2.5 md:text-sm"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E3EB] bg-white text-[#171717] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="border-b border-[#E1E3EB] bg-white px-5 pb-6 pt-2 shadow-sm md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {SECTION_LINKS.map((link) => (
                <li key={link.hash}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink(link.hash)}
                    className="block w-full rounded-xl px-3 py-2.5 text-left text-base font-semibold text-[#171717] hover:bg-[#F3F5FF] hover:text-[#2347D9]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/archive"
                  className="block rounded-xl px-3 py-2.5 text-base font-semibold text-[#171717] hover:bg-[#F3F5FF] hover:text-[#2347D9]"
                >
                  Creative Archive
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="block rounded-xl px-3 py-2.5 text-base font-semibold text-[#2347D9] hover:bg-[#F3F5FF]"
                >
                  Start a Project
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
