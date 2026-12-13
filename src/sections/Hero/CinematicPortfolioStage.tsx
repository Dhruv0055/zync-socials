import { useLayoutEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES, HERO_CANVA_CARDS } from '../../data/canvaPortfolio'
import { BEAT_ANCHORS, motionDirectorState } from '../../animation/MotionDirector'
import { HeroPortfolioFallback } from './HeroPortfolioFallback'


interface CinematicPortfolioStageProps {
  mode: 'intro' | 'campaigns'
  webglSupported: boolean
  reducedMotion: boolean
  isMobile: boolean
  activeDot: number
}
const smooth = (v: number) => { const t = Math.max(0, Math.min(1,v)); return t*t*(3-2*t) }

export function CinematicPortfolioStage({mode,webglSupported,reducedMotion,isMobile,activeDot}: CinematicPortfolioStageProps) {
  // Compact viewports use the DOM renderer, not a static experience.
  const cinematic = !reducedMotion
  const opening=mode==='intro'
  const navigate = useNavigate()
  const stageRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const overviewRef = useRef<HTMLDivElement>(null)
  const projectRefs = useRef<(HTMLDivElement|null)[]>([])
  const progressRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(()=>{
    if(opening){
      motionDirectorState.introProgress=cinematic?0:1
      if(!cinematic)return
      const intro=gsap.to(motionDirectorState,{introProgress:1,duration:1.85,ease:'power3.out'})
      return()=>{intro.kill()}
    }
    if(!cinematic)return
    let last=-1
    const apply=(el:HTMLElement|null,alpha:number,shift:number,interactive:boolean)=>{
      if(!el)return
      el.style.opacity=String(alpha)
      el.style.transform=`translate3d(0,${shift}px,0)`
      el.inert=!interactive
      el.style.visibility=alpha<.001?'hidden':'visible'
    }
    const render=()=>{
      const p=Math.max(.14,motionDirectorState.cinematicProgress)
      if(p===last)return
      last=p
      let active=1
      for(let i=2;i<BEAT_ANCHORS.length;i++){
        if(Math.abs(p-BEAT_ANCHORS[i])<Math.abs(p-BEAT_ANCHORS[active]))active=i
      }
      apply(overviewRef.current,active===1?1:0,0,active===1)
      CANVA_CASE_STUDIES.forEach((_,i)=>{
        const center=BEAT_ANCHORS[i+2]
        const alpha=active===i+2?(i===CANVA_CASE_STUDIES.length-1?1-smooth((p-.945)/.035):1):0
        apply(projectRefs.current[i],alpha,Math.max(-4,Math.min(4,(center-p)*45)),active===i+2)
      })
      if(progressRef.current){
        progressRef.current.style.transform=`scaleX(${(p-.14)/.86})`
        progressRef.current.style.opacity=String(1-smooth((p-.95)/.05))
      }
    }
    render();gsap.ticker.add(render)
    return()=>{gsap.ticker.remove(render)}
  },[cinematic,opening])

  function goToIndex() { document.getElementById('selected-portfolio')?.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'}) }
  function goToPortfolio() {
    if (!cinematic) return goToIndex()
    document.getElementById('campaigns')?.scrollIntoView({behavior:'smooth',block:'start'})
  }
  return (
    <section id={opening?'hero':'campaigns'} ref={stageRef}
      aria-label={opening?'Portfolio opening':'Client campaign portfolio'}
      data-motion-mode={cinematic ? (webglSupported ? 'webgl' : 'dom') : 'reduced'} data-motion-version="paced-v8"
      className={opening?`relative w-full min-h-[100svh] ${isMobile?'cinematic-compact':''}`:cinematic?(isMobile?'relative w-full h-[900svh] cinematic-compact':'relative w-full h-[1080svh]'):'hidden'}>
      <div data-cinematic-sticky className={cinematic&&!opening?'sticky top-0 h-[100svh] w-full':'relative min-h-[100svh] w-full'}>
        {opening && <div ref={glowRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]"
          style={{background:'radial-gradient(ellipse at 50% 48%, rgba(180,193,255,0.15),transparent 58%)'}}>
          <svg viewBox="0 0 1440 720" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="xMidYMid meet">
            <path d="M140 430 Q720 250 1300 430" stroke="#2347D9" strokeOpacity=".17" strokeDasharray="4 6"/>
            <path d="M220 470 Q720 330 1220 470" stroke="#2347D9" strokeOpacity=".10"/>
          </svg>
        </div>}
        {cinematic && !webglSupported && <HeroPortfolioFallback animated fixedProgress={opening?0:undefined} onSelectCard={item=>navigate('/portfolio/'+item.slug)} />}
        {opening && <div ref={heroRef} className={`cinematic-hero-overlay pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between px-5 pb-6 pt-24 md:px-12 ${cinematic?'min-h-[100svh]':'min-h-[100svh] gap-5'}`}>
          <div className="hero-title-copy text-center">
            <h1 className="hero-display mt-4 text-[#171717]">Good work.<span className="block text-[#2347D9]">Made to move.</span></h1>
          </div>
          {!cinematic && <HeroPortfolioFallback animated={false} onSelectCard={item=>navigate('/portfolio/'+item.slug)} />}
          <div className="hero-footer-copy w-full text-center">
            <div className="mb-4 flex justify-center gap-1.5" aria-hidden="true">
              {HERO_CANVA_CARDS.map((c,i)=><span key={c.id} className={`h-1.5 rounded-full transition-all ${activeDot===i?'w-5 bg-[#2347D9]':'w-1.5 bg-[#E1E3EB]'}`}/>)}
            </div>
            <p className="mx-auto max-w-2xl text-lg font-medium md:text-[22px]">Building internet-first brands &amp; digital experiences.</p>
            <p className="mx-auto mt-1.5 max-w-xl text-sm text-[#62636C] md:text-base">Branding, creative direction, and social campaigns from the Zync Socials portfolio.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={goToPortfolio} className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2347D9]">Explore portfolio <ArrowUpRight className="h-4 w-4"/></button>
              <button type="button" onClick={()=>document.getElementById('team')?.scrollIntoView({behavior:reducedMotion?'auto':'smooth'})} className="pointer-events-auto rounded-full border border-[#E1E3EB] bg-white px-6 py-3 text-sm font-semibold">Meet the studio</button>
            </div>
            <div className="mt-5 flex w-full items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-wide text-[#62636C]"><span className="inline-flex items-center gap-1">Scroll to explore <ArrowDown className="h-3 w-3"/></span><span>Portfolio 2026 · Zync Socials</span></div>
          </div>
        </div>}
        {cinematic && !opening && <>
          <div ref={overviewRef} inert style={{opacity:0}} className="cinematic-project-overlay pointer-events-none absolute inset-0 z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-5 pb-12 pt-24 md:px-12">
            <header>
              <span className="text-xs font-bold uppercase tracking-[.16em] text-[#2347D9]">Selected portfolio</span>
              <h2 className="section-display mt-2">Client &amp; Collaborations</h2>
              <p className="mt-2 max-w-md text-sm text-[#62636C]">Visual representations / creative direction / editing / production / execution.</p>
            </header>
            <div className="flex flex-wrap gap-x-5 gap-y-1 md:gap-x-8">{CANVA_CASE_STUDIES.map(study=><Link key={study.id} to={'/portfolio/'+study.slug} className="pointer-events-auto py-2 text-sm font-medium underline underline-offset-4 hover:text-[#2347D9]">{study.name}</Link>)}</div>
          </div>
          {CANVA_CASE_STUDIES.map((study,i)=><div key={study.id} ref={el=>{projectRefs.current[i]=el}} inert style={{opacity:0}} className="cinematic-project-overlay cinematic-campaign pointer-events-none absolute inset-0 z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-5 pb-12 pt-24 md:px-12">
            <header className={i%2?'text-right':''}>
              <h3 className="cinematic-campaign-title font-bold leading-none tracking-[-.04em]">{study.name}</h3>
            </header>
            <div className="cinematic-project-footer flex flex-col items-start justify-between gap-2 border-t border-[#E1E3EB]/80 pt-3 sm:flex-row sm:items-end sm:gap-5">
              <div className="cinematic-project-copy max-w-2xl">
                <p className="cinematic-description text-base font-medium leading-snug text-[#171717] md:text-lg">{study.objective}</p>
                
              </div>
              <Link to={'/portfolio/'+study.slug} className="pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2347D9] px-4 py-2 text-xs font-semibold text-white sm:px-5 sm:py-3 sm:text-sm">View project <ArrowUpRight className="h-4 w-4"/></Link>
            </div>
          </div>)}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-0.5" aria-hidden="true"><div ref={progressRef} className="h-full origin-left bg-[#2347D9]" style={{transform:'scaleX(0)'}}/></div>
          <button type="button" onClick={goToIndex} className="cinematic-skip absolute bottom-2 right-4 z-40 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#62636C] shadow-sm">Skip to project index</button>
        </>}
      </div>
    </section>
  )
}
