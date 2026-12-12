import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES, HERO_CANVA_CARDS } from '../../data/canvaPortfolio'
import { BEAT_ANCHORS, motionDirectorState } from '../../animation/MotionDirector'
import { HeroPortfolioFallback } from './HeroPortfolioFallback'

gsap.registerPlugin(ScrollTrigger)

interface CinematicPortfolioStageProps {
  webglSupported: boolean
  reducedMotion: boolean
  isMobile: boolean
  activeDot: number
}

export function CinematicPortfolioStage({
  webglSupported,
  reducedMotion,
  isMobile,
  activeDot,
}: CinematicPortfolioStageProps) {
  const navigate = useNavigate()
  const stageRef = useRef<HTMLDivElement>(null)
  const heroOverlayRef = useRef<HTMLDivElement>(null)
  const heroHeadlineRef = useRef<HTMLDivElement>(null)
  const heroAtmosphereRef = useRef<HTMLDivElement>(null)
  const portfolioIndexRef = useRef<HTMLDivElement>(null)
  const projectRefs = useRef<(HTMLDivElement | null)[]>([])
  const [fallbackProgress, setFallbackProgress] = useState(0)

  // 1. Opening sequence (~1.85s, interruptible by scroll)
  useEffect(() => {
    if (reducedMotion) {
      motionDirectorState.introProgress = 1
      return
    }
    motionDirectorState.introProgress = 0
    const introTween = gsap.to(motionDirectorState, {
      introProgress: 1,
      duration: 1.85,
      ease: 'power3.out',
    })

    if (heroHeadlineRef.current) {
      gsap.fromTo(
        heroHeadlineRef.current,
        { clipPath: 'inset(0 0 100% 0)', y: 22, opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
      )
    }

    return () => {
      introTween.kill()
    }
  }, [reducedMotion])

  // 2. Single authoritative ScrollTrigger driving the 8-beat continuous timeline
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: 'bottom bottom',
        scrub: false,
        onUpdate: (self) => {
          const p = self.progress
          motionDirectorState.cinematicProgress = p
          if (!webglSupported) {
            setFallbackProgress(Math.min(1, p / 0.16))
          }

          // Smooth overlapping opacity & Y-translation for each HTML beat (zero abrupt cuts)
          if (heroOverlayRef.current) {
            const heroAlpha = Math.max(0, 1 - p / 0.11)
            heroOverlayRef.current.style.opacity = String(heroAlpha)
            heroOverlayRef.current.style.transform = `translate3d(0, ${-p * 420}px, 0)`
            heroOverlayRef.current.style.pointerEvents = heroAlpha > 0.15 ? 'auto' : 'none'
          }

          if (heroAtmosphereRef.current) {
            const atmoAlpha = Math.max(0.15, 1 - p / 0.25)
            heroAtmosphereRef.current.style.opacity = String(atmoAlpha)
          }

          if (portfolioIndexRef.current) {
            const inAlpha = Math.min(1, Math.max(0, (p - 0.08) / 0.06))
            const outAlpha = Math.min(1, Math.max(0, (0.24 - p) / 0.05))
            const alpha = Math.min(inAlpha, outAlpha)
            portfolioIndexRef.current.style.opacity = String(alpha)
            portfolioIndexRef.current.style.pointerEvents = alpha > 0.2 ? 'auto' : 'none'
          }

          // Beats 2..7: 6 interconnected full-screen campaign environments
          CANVA_CASE_STUDIES.forEach((_, idx) => {
            const el = projectRefs.current[idx]
            if (!el) return
            const center = BEAT_ANCHORS[idx + 2]
            const halfSpan = 0.075
            const dist = Math.abs(p - center)
            const alpha = Math.max(0, Math.min(1, 1 - Math.max(0, dist - 0.025) / (halfSpan - 0.025)))
            const yShift = (p - center) * -180
            el.style.opacity = String(alpha)
            el.style.transform = `translate3d(0, ${yShift}px, 0)`
            el.style.pointerEvents = alpha > 0.25 ? 'auto' : 'none'
          })
        },
      })
    }, stage)

    return () => ctx.revert()
  }, [webglSupported])

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      ref={stageRef}
      aria-label="Continuous Cinematic Hero and Portfolio"
      className={`relative w-full bg-transparent ${isMobile ? 'h-[480vh]' : 'h-[760vh]'}`}
    >
      <div id="portfolio" className="absolute top-[14%] left-0 h-px w-px" aria-hidden="true" />

      <div className="sticky top-0 flex h-screen w-full flex-col justify-between bg-transparent">
        {/* Hero Atmospheric Spotlight + Restrained Thin Connecting Arcs */}
        <div
          ref={heroAtmosphereRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[6] flex items-center justify-center"
        >
          <div
            className="h-[68vh] w-[84vw] max-w-[1160px] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 56% 52% at 50% 50%, rgba(255,255,255,0.88) 0%, rgba(180,193,255,0.14) 56%, transparent 100%)',
            }}
          />
          <svg
            viewBox="0 0 1440 720"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M 140 430 Q 720 250 1300 430"
              stroke="#2347D9"
              strokeWidth="0.85"
              strokeOpacity="0.14"
              strokeDasharray="4 6"
            />
            <path
              d="M 220 470 Q 720 330 1220 470"
              stroke="#2347D9"
              strokeWidth="0.7"
              strokeOpacity="0.1"
            />
            <circle cx="220" cy="470" r="2.5" fill="#2347D9" fillOpacity="0.22" />
            <circle cx="720" cy="340" r="2.5" fill="#2347D9" fillOpacity="0.22" />
            <circle cx="1220" cy="470" r="2.5" fill="#2347D9" fillOpacity="0.22" />
          </svg>
        </div>

        {/* WebGL Fallback if WebGL is unsupported */}
        {!webglSupported && (
          <div className="pointer-events-auto absolute inset-0 z-10 flex items-center justify-center pt-12">
            <HeroPortfolioFallback
              progress={fallbackProgress}
              onSelectCard={(item) => navigate(`/portfolio/${item.slug}`)}
            />
          </div>
        )}

        {/* BEAT 0: HERO OVERLAY */}
        <div
          ref={heroOverlayRef}
          className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pb-6 pt-20 md:px-12 md:pb-8 md:pt-24"
        >
          <div ref={heroHeadlineRef} className="flex flex-col items-center text-center">
            <span className="inline-flex items-center rounded-full border border-[#E1E3EB] bg-[#F3F5FF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#2347D9] uppercase">
              CREATOR-LED AGENCY / SURAT, INDIA
            </span>

            <h1 className="hero-display mt-4 text-[#171717]">
              Good work.
              <span className="block text-[#2347D9]">Made to move.</span>
            </h1>
          </div>

          <div className="pointer-events-none hidden w-full items-center justify-between px-4 lg:flex">
            <span className="rounded-full bg-[#2347D9] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm">
              + Brand identity
            </span>
            <span className="rounded-full bg-[#2347D9] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm">
              + Creative direction
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-1.5" aria-hidden="true">
              {HERO_CANVA_CARDS.map((c, idx) => (
                <span
                  key={c.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeDot === idx ? 'w-5 bg-[#2347D9]' : 'w-1.5 bg-[#E1E3EB]'
                  }`}
                />
              ))}
            </div>

            <p className="max-w-2xl text-lg font-medium text-[#171717] md:text-[22px] md:leading-snug">
              Building internet-first brands &amp; digital experiences.
            </p>
            <p className="mt-1.5 max-w-xl text-sm text-[#62636C] md:text-base">
              Branding, creative direction, and social campaigns from the Zync Socials portfolio.
            </p>

            <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('#selected-portfolio')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2347D9]"
              >
                Explore portfolio
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#studio')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E3EB] bg-white/95 px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
              >
                Meet the studio
              </button>
            </div>

            <div className="mt-5 flex w-full items-center justify-between text-[11px] font-medium tracking-wider text-[#62636C] uppercase">
              <span className="inline-flex items-center gap-1.5">
                SCROLL TO EXPLORE <ArrowDown className="h-3 w-3" aria-hidden="true" />
              </span>
              <span>Portfolio 2026 · Zync Socials</span>
            </div>
          </div>
        </div>

        {/* BEAT 1: SELECTED PORTFOLIO OVERVIEW */}
        <div
          ref={portfolioIndexRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 pb-8 pt-24 md:px-12 md:pt-28"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
                02 / SELECTED PORTFOLIO
              </span>
              <h2 className="section-display mt-1 text-[#171717]">Six different worlds.</h2>
              <p className="mt-2 max-w-md text-sm text-[#62636C] md:text-base">
                Keep scrolling to travel through all six campaign environments, or select any world
                below.
              </p>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 md:justify-start">
            {CANVA_CASE_STUDIES.map((study) => (
              <Link
                key={study.id}
                to={`/portfolio/${study.slug}`}
                className="rounded-full border border-[#E1E3EB] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#171717] shadow-xs transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
              >
                {study.number} · {study.name}
              </Link>
            ))}
          </div>
        </div>

        {/* BEATS 2..7: SIX INTERCONNECTED FULL-SCREEN CAMPAIGN ENVIRONMENTS */}
        {CANVA_CASE_STUDIES.map((study, idx) => {
          const isLeft = idx % 2 === 0
          return (
            <div
              key={study.id}
              ref={(el) => {
                projectRefs.current[idx] = el
              }}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-20 mx-auto flex h-full w-full max-w-[1440px] items-center px-5 md:px-12"
            >
              <div
                className={`w-full max-w-md rounded-3xl border border-[#E1E3EB]/90 bg-white/88 p-6 shadow-lg backdrop-blur-sm md:p-8 ${
                  isLeft ? 'mr-auto' : 'ml-auto'
                }`}
              >
                <span
                  style={{ color: study.palette.accent }}
                  className="text-xs font-bold tracking-[0.16em] uppercase"
                >
                  PROJECT {study.number} / {study.category}
                </span>
                <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#171717] md:text-4xl">
                  {study.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#62636C] md:text-base">
                  {study.objective}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {study.personality.slice(0, 4).map((trait) => (
                    <span
                      key={trait}
                      className="rounded-full bg-[#F3F5FF] px-3 py-1 text-[11px] font-semibold text-[#171717]"
                    >
                      {trait}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E1E3EB] pt-4">
                  <span className="text-xs font-medium text-[#62636C]">
                    {study.visualDirection.slice(0, 42)}…
                  </span>
                  <Link
                    to={`/portfolio/${study.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2347D9] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B38B3]"
                  >
                    Open Brief
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
