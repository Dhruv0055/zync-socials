import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import {
  CANVA_CAPABILITY_FORMATS,
  CANVA_CAPABILITY_WALL,
  type CanvaCapabilityItem,
} from '../../data/canvaPortfolio'

const ASPECT_CLASS: Record<CanvaCapabilityItem['aspect'], string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[16/10]',
  story: 'aspect-[9/14]',
}

export function CreativeCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-[#E1E3EB]/80 bg-[#F3F5FF]/45 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              04 / CREATIVE CAPABILITIES
            </span>
            <h2 id="capabilities-heading" className="section-display mt-2 text-[#171717]">
              More than one medium.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#62636C] md:text-base">
              Visual representations, AI creatives, lifestyle content, advertisement creatives, and
              production — curated directly from the Canva portfolio.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end">
            {CANVA_CAPABILITY_FORMATS.map((format) => (
              <span
                key={format}
                className="rounded-full border border-[#E1E3EB] bg-[#F3F5FF] px-3.5 py-1.5 text-xs font-medium text-[#171717]"
              >
                {format}
              </span>
            ))}
          </div>
        </div>

        {/* Canva-only Editorial Capabilities Wall */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CANVA_CAPABILITY_WALL.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#E1E3EB] bg-[#F3F5FF] ${
                item.aspect === 'landscape' ? 'sm:col-span-2' : ''
              }`}
            >
              <div className={`flex w-full items-center justify-center overflow-hidden bg-white p-2 ${ASPECT_CLASS[item.aspect]}`}>
                <img
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.format}`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-center justify-between gap-3 bg-white p-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-[#2347D9] uppercase">
                    {item.format}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#171717]">
                    {item.title}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#62636C]">{item.project}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between rounded-2xl border border-[#E1E3EB] bg-[#F3F5FF] p-5 md:p-6">
          <div>
            <p className="text-sm font-bold text-[#171717]">
              Looking for our broader Cosmos visual archive?
            </p>
            <p className="mt-0.5 text-xs text-[#62636C]">
              Explore Flavour Trails Brandkit, JK Shah Brand Kit, and Zync Originals in our
              dedicated Creative Archive.
            </p>
          </div>
          <Link
            to="/archive"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2347D9] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1B38B3]"
          >
            Open Creative Archive
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
