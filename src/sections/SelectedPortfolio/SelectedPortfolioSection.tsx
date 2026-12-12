import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'

export function SelectedPortfolioSection() {
  return (
    <section
      id="selected-portfolio"
      aria-labelledby="selected-portfolio-heading"
      className="border-t border-[#E1E3EB]/80 bg-[#FAF9F8]/55 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              03 / SIX ORIGINAL SHOWCASES
            </span>
            <h2 id="selected-portfolio-heading" className="section-display mt-2 text-[#171717]">
              Six different worlds.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#62636C] md:text-base">
            Editorial project showcases from the Zync Socials Canva portfolio. Select any project
            to explore its full brief, brand personality, and campaign artwork.
          </p>
        </div>

        {/* Mixed Editorial Exhibition Layout (Landscape & Portrait) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {CANVA_CASE_STUDIES.map((study, idx) => {
            const isWide = idx === 0 || idx === 3 || idx === 5
            const secondaryImg = study.galleryImages[1]?.url ?? study.gridImage

            return (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl border border-[#E1E3EB] bg-white transition-shadow hover:shadow-xl ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <Link
                  to={`/portfolio/${study.slug}`}
                  className="flex h-full flex-col justify-between"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#E1E3EB] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/4]'
                    }`}
                  >
                    <img
                      src={study.coverImage}
                      alt={`${study.name} — ${study.category}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    {/* Secondary creative subtle reveal on hover */}
                    <img
                      src={secondaryImg}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-95"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#171717] shadow-xs">
                      {study.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#2347D9] uppercase">
                        {study.category}
                      </p>
                      <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#171717] md:text-3xl">
                        {study.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#62636C]">{study.objective}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E1E3EB] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {study.personality.slice(0, 3).map((trait) => (
                          <span
                            key={trait}
                            className="rounded-full bg-[#F3F5FF] px-2.5 py-0.5 text-[11px] font-medium text-[#171717]"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F5FF] text-[#2347D9] transition-colors group-hover:bg-[#2347D9] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
