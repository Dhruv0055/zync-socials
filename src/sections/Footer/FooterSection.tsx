import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

export function FooterSection() {
  return (
    <footer className="border-t border-[#E1E3EB]/80 bg-[#F3F5FF]/65 pt-16 pb-10 md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#171717]">
              Creator-led marketing &amp; social media agency.
            </p>
            <p className="mt-2 text-sm text-[#62636C]">Surat, Gujarat, India</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#2347D9] uppercase">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#171717]">
                <li>
                  <Link to="/#selected-portfolio" className="hover:text-[#2347D9]">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/#studio" className="hover:text-[#2347D9]">
                    Studio
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-[#2347D9]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/archive" className="hover:text-[#2347D9]">
                    Creative Archive
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#2347D9]">
                    Start a Project
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-wider text-[#2347D9] uppercase">Connect</p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#171717]">
                <li>
                  <a
                    href="https://www.instagram.com/zyncsocials/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#2347D9]"
                  >
                    Instagram (@zyncsocials)
                  </a>
                </li>
                <li>
                  <a href="mailto:zyncsocials@gmail.com" className="hover:text-[#2347D9]">
                    zyncsocials@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919908782847"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#2347D9]"
                  >
                    +91 9908782847
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-wider text-[#2347D9] uppercase">Projects</p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#171717]">
                <li>
                  <Link to="/portfolio/the-artisans-table" className="hover:text-[#2347D9]">
                    The Artisans Table
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio/nuno-clothing" className="hover:text-[#2347D9]">
                    Nuno Clothing
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio/hazelwolf" className="hover:text-[#2347D9]">
                    Hazelwolf
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio/solevo" className="hover:text-[#2347D9]">
                    Solevo
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio/jk-shah-classes" className="hover:text-[#2347D9]">
                    JK Shah Classes
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-t border-[#E1E3EB] pt-8">
          <motion.p
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="text-center text-[clamp(3.25rem,13.5vw,11.5rem)] font-bold leading-none tracking-[-0.05em] text-[#2347D9] select-none"
          >
            zync socials.
          </motion.p>
          <p className="mt-6 text-center text-xs text-[#62636C]">
            © {new Date().getFullYear()} Zync Socials. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
