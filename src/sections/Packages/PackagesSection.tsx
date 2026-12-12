import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { PACKAGES, type SocialPackage } from '../../data/packages'

interface PackagesSectionProps {
  onSelectPackage: (pkg: SocialPackage) => void
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="border-t border-[#E1E3EB]/80 bg-[#F3F5FF]/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              08 / SOCIAL MEDIA PACKAGES
            </span>
            <h2 id="packages-heading" className="section-display mt-2 text-[#171717]">
              Pick your pace.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#62636C] md:text-base">
            Structured monthly retainers tailored to your brand stage. Custom pricing shared on
            request.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-3xl border p-7 transition-shadow hover:shadow-xl md:p-8 ${
                pkg.featured
                  ? 'border-[#2347D9] bg-white shadow-lg'
                  : 'border-[#E1E3EB] bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-[#171717]">{pkg.name}</h3>
                  {pkg.featured && (
                    <span className="rounded-full bg-[#2347D9] px-3 py-1 text-[11px] font-bold text-white uppercase">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2 border-b border-[#E1E3EB] pb-5">
                  <span className="text-4xl font-bold tracking-tight text-[#2347D9]">
                    {pkg.postsCount}
                  </span>
                  <span className="text-sm font-medium text-[#62636C]">posts per month</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#62636C]">{pkg.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#171717]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2347D9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                  pkg.featured
                    ? 'bg-[#2347D9] text-white hover:bg-[#1B38B3]'
                    : 'bg-[#171717] text-white hover:bg-[#2347D9]'
                }`}
              >
                Request Pricing
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
