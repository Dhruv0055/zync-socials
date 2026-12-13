import { motion } from 'motion/react'
import { TESTIMONIALS } from '../../data/testimonials'

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-transparent py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div>
          <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
            Testimonials
          </span>
          <h2 id="testimonials-heading" className="section-display mt-2 text-[#171717]">
            Good work speaks.
          </h2>
        </div>

        <div className="mt-12 space-y-16">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex min-h-[55svh] max-w-5xl flex-col justify-center py-10 md:py-16"
            >
              <div>
                {item.highlightStat && (
                  <div className="mb-6 inline-flex flex-col">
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

                <p className="text-lg leading-relaxed text-[#171717] md:text-2xl">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 pt-5">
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
