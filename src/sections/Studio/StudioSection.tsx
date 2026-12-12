import { useState } from 'react'
import { motion } from 'motion/react'

interface ProcessStep {
  number: string
  title: string
  description: string
  image: string
  sheetTag: string
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Strategy',
    description:
      'Audience research, cultural positioning, and content architecture tailored to how people actually scroll and engage.',
    image: '/assets/canva/zync-strategy.png',
    sheetTag: 'Brand Positioning & Brief',
  },
  {
    number: '02',
    title: 'Direction',
    description:
      'Visual moodboards, typography systems, set styling, and art direction that give every campaign a cohesive signature.',
    image: '/assets/canva/artisans-toast.jpg',
    sheetTag: 'Moodboard & Visual Language',
  },
  {
    number: '03',
    title: 'Production',
    description:
      'End-to-end shoot coordination, creator casting, photography, and short-form video production.',
    image: '/assets/canva/hazelwolf-wolf-reserve.png',
    sheetTag: 'Editorial Shoots & Reels',
  },
  {
    number: '04',
    title: 'Execution',
    description:
      'High-craft editing, grid curation, campaign rollouts, and community engagement that keep brands moving.',
    image: '/assets/canva/zync-grid.jpg',
    sheetTag: 'Campaign Rollout & Growth',
  },
]

export function StudioSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="border-t border-[#E1E3EB]/80 bg-[#F3F5FF]/45 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Editorial Copy & Interactive 4-Step Process */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              06 / THE STUDIO
            </span>
            <h2 id="studio-heading" className="section-display mt-2 text-[#171717]">
              Creativity meets strategy.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#62636C]">
              A creator-led marketing and social media agency based in Surat, combining branding,
              creative direction and digital content.
            </p>

            <div className="mt-8 space-y-3" role="tablist" aria-label="Creative process steps">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx
                return (
                  <button
                    key={step.number}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      isActive
                        ? 'border-[#2347D9] bg-white shadow-md'
                        : 'border-[#E1E3EB] bg-white/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-[#171717]">
                        <span className="mr-3 text-[#2347D9]">{step.number}</span>
                        {step.title}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isActive ? 'bg-[#2347D9]' : 'bg-[#E1E3EB]'
                        }`}
                      />
                    </div>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-2.5 text-sm leading-relaxed text-[#62636C]"
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Approved Floating Editorial Moodboard (overlapping sheets, no spheres/cubes) */}
          <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden lg:col-span-6 lg:min-h-[520px]">
            <div className="relative h-[400px] w-full max-w-[480px] sm:h-[460px]">
              {PROCESS_STEPS.map((step, idx) => {
                const isSelected = activeStep === idx
                const baseAngles = [-6, 4, -3, 5]
                const baseOffsets = [
                  { x: -24, y: -18 },
                  { x: 26, y: -10 },
                  { x: -16, y: 20 },
                  { x: 18, y: 24 },
                ]
                const offset = baseOffsets[idx]

                return (
                  <motion.button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    animate={{
                      rotate: isSelected ? 0 : baseAngles[idx],
                      x: isSelected ? 0 : offset.x,
                      y: isSelected ? -8 : offset.y,
                      scale: isSelected ? 1.03 : 0.94,
                      zIndex: isSelected ? 30 : 10 + idx,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="absolute inset-6 overflow-hidden rounded-3xl border border-[#E1E3EB] bg-white p-3 text-left shadow-xl"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#F3F5FF]">
                      <img
                        src={step.image}
                        alt={`${step.title} — ${step.sheetTag}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-white/95 px-3.5 py-2 backdrop-blur-xs">
                        <span className="text-xs font-bold text-[#171717]">
                          {step.number} · {step.sheetTag}
                        </span>
                        <span className="text-[11px] font-semibold text-[#2347D9]">
                          {step.title}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
