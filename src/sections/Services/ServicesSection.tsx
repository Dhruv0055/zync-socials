import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { motionDirectorState } from '../../animation/MotionDirector'

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id)
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]

  const selectService = (id: string, index: number) => {
    setActiveId(id)
    motionDirectorState.activeServiceIndex = index
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#E1E3EB]/80 bg-transparent py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
            07 / SERVICES
          </span>
          <h2 id="services-heading" className="section-display mt-2 text-[#171717]">
            Ideas into impact.
          </h2>
          <p className="mt-3 text-sm text-[#62636C] md:text-base">
            A full creative toolkit for brands that want to move.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Editorial Service Accordion */}
          <div className="divide-y divide-[#E1E3EB] border-y border-[#E1E3EB] lg:col-span-6">
            {SERVICES.map((service, idx) => {
              const isOpen = service.id === activeId
              return (
                <div key={service.id} className="py-4 md:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => selectService(service.id, idx)}
                    onMouseEnter={() => {
                      motionDirectorState.activeServiceIndex = idx
                    }}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-bold text-[#62636C]">{service.number}</span>
                      <span
                        className={`text-xl font-bold tracking-tight transition-colors md:text-2xl ${
                          isOpen ? 'text-[#2347D9]' : 'text-[#171717] hover:text-[#2347D9]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#2347D9]' : 'text-[#62636C]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pl-8 pt-3 pr-2">
                          <p className="text-sm leading-relaxed text-[#62636C]">
                            {service.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {service.inclusions.map((inc) => (
                              <span
                                key={inc}
                                className="rounded-full bg-[#F3F5FF] px-3 py-1 text-xs font-medium text-[#171717]"
                              >
                                {inc}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right: Distinct Dynamic Artwork Preview */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E1E3EB] bg-[#F3F5FF] p-4 md:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)', scale: 0.98 }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  exit={{ opacity: 0, clipPath: 'inset(0 0 12% 0)', scale: 0.98 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl bg-white shadow-md"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={activeService.previewImage}
                      alt={activeService.previewCaption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#2347D9] uppercase">
                        {activeService.accentTag}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#171717]">
                        {activeService.previewCaption}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#F3F5FF] px-3 py-1 text-xs font-bold text-[#2347D9]">
                      {activeService.number}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
