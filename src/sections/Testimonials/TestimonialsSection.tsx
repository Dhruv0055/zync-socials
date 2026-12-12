import { motion } from 'motion/react'
import { TESTIMONIALS } from '../../data/testimonials'

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-[#E1E3EB]/80 bg-white/45 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div>
          <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
            10 / TESTIMONIALS
          </span>
          <h2 id="testimonials-heading" className="section-display mt-2 text-[#171717]">
            Good work speaks.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className={`flex flex-col justify-between rounded-3xl border border-[#E1E3EB] bg-white p-7 md:p-10 ${
                item.highlightStat ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div>
                {item.highlightStat && (
                  <div className="mb-6 inline-flex flex-col rounded-2xl bg-[#F3F5FF] p-5">
                    <span className="text-5xl font-bold tracking-tight text-[#2347D9] md:text-6xl">
                      {item.highlightStat.value}
                    </span>
                    <span className="mt-1 text-sm font-semibold text-[#171717]">
                      {item.highlightStat.label}
                    </span>
                    <span className="mt-1 text-xs text-[#62636C]">
                      {item.highlightStat.attribution}
                    </span>
                  </div>
                )}

                <p className="text-base leading-relaxed text-[#171717] md:text-lg">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 border-t border-[#E1E3EB] pt-5">
                <p className="text-base font-bold text-[#171717]">{item.author}</p>
                <p className="text-sm font-medium text-[#2347D9]">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
