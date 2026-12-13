import { useState } from 'react'
import { motion } from 'motion/react'

interface ProcessStep {
  number: string
  title: string
  description: string
  sheetTag: string
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Strategy',
    description:
      'Audience research, cultural positioning, and content architecture tailored to how people actually scroll and engage.',
    sheetTag: 'Brand Positioning & Brief',
  },
  {
    number: '02',
    title: 'Direction',
    description:
      'Visual moodboards, typography systems, set styling, and art direction that give every campaign a cohesive signature.',
    sheetTag: 'Moodboard & Visual Language',
  },
  {
    number: '03',
    title: 'Production',
    description:
      'End-to-end shoot coordination, creator casting, photography, and short-form video production.',
    sheetTag: 'Editorial Shoots & Reels',
  },
  {
    number: '04',
    title: 'Execution',
    description:
      'High-craft editing, grid curation, campaign rollouts, and community engagement that keep brands moving.',
    sheetTag: 'Campaign Rollout & Growth',
  },
]

export function StudioSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="bg-transparent py-20 md:py-28"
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
                    className={`w-full py-4 text-left transition-colors ${isActive ? 'text-[#2347D9]' : 'text-[#62636C] hover:text-[#2347D9]'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">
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

          <div className="relative flex min-h-[290px] items-center justify-center lg:col-span-6 lg:min-h-[420px]" aria-live="polite">
            <motion.div key={activeStep} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.55,ease:[.22,1,.36,1]}} className="w-full py-12">
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-[#2347D9]">{PROCESS_STEPS[activeStep].sheetTag}</p>
              <div className="mt-5 text-[clamp(2.5rem,6.5vw,6rem)] font-bold leading-[.95] tracking-[-.06em] text-[#171717] break-words">{PROCESS_STEPS[activeStep].title}<span className="text-[#2347D9]">.</span></div>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-[#62636C]">{PROCESS_STEPS[activeStep].description}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
