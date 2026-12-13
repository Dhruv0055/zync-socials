import { Component, useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { BEAT_ANCHORS, motionDirectorState } from '../../animation/MotionDirector'
import { CLIENT_LOGOS } from '../../data/clientLogos'
import { TESTIMONIALS } from '../../data/testimonials'
import { GlobalAnimatedBackground } from '../../components/layout/GlobalAnimatedBackground'
import { PersistentCinematicCanvas } from '../../three/PersistentCinematicCanvas'
import { CinematicPortfolioStage } from '../../sections/Hero/CinematicPortfolioStage'
import { SelectedPortfolioSection } from '../../sections/SelectedPortfolio/SelectedPortfolioSection'
import { CreativeCapabilitiesSection } from '../../sections/CreativeCapabilities/CreativeCapabilitiesSection'
import { CollaborationsSection } from '../../sections/Collaborations/CollaborationsSection'
import { ServicesSection } from '../../sections/Services/ServicesSection'
import { PackagesSection } from '../../sections/Packages/PackagesSection'
import { TeamSection } from '../../sections/Team/TeamSection'
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection'
import { ContactSection } from '../../sections/Contact/ContactSection'
import { FooterSection } from '../../sections/Footer/FooterSection'
import type { SocialPackage } from '../../data/packages'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'

class CanvasBoundary extends Component<{children: ReactNode; onFailure: () => void},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.onFailure()}
  render(){return this.state.failed?null:this.props.children}
}

export function HomePage() {
  const reducedMotion = useReducedMotion()
  const isMobile = useMediaQuery('(max-width: 767px), (max-aspect-ratio: 5/4), (max-height: 540px)')
  const { supported, checked, isSoftwareRenderer } = useWebGLSupport()
  const [canvasReady,setCanvasReady] = useState(false)
  const [canvasFailed,setCanvasFailed] = useState(false)
  const onReady=useCallback(()=>setCanvasReady(true),[])
  const onFailure=useCallback(()=>{setCanvasReady(false);setCanvasFailed(true)},[])
  const useCanvas=checked && supported && !isSoftwareRenderer && !reducedMotion && !isMobile && !canvasFailed
  const webglSupported=useCanvas && canvasReady
  const location = useLocation()
  const navigate = useNavigate()
  const [preselectedPackage, setPreselectedPackage] = useState<string | null>(null)
  const [activeDot, setActiveDot] = useState(3)

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
        }, 60)
      }
    }
  }, [location.hash, reducedMotion])

  // One scroll clock for the two animated chapters. Keep the hero fan at its
  // approved composition while the intervening editorial pages are read.
  useLayoutEffect(()=>{
    const stage=document.getElementById('campaigns')
    if(!stage || reducedMotion) return
    let target=0, wasCampaign=false
    const update=()=>{
      const r=stage.getBoundingClientRect()
      const vh=stage.querySelector<HTMLElement>('[data-cinematic-sticky]')?.offsetHeight || window.innerHeight
      const campaign=r.top < vh
      const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-vh)))
      // Add readable resting poses at each beat, with long continuous transitions.
      // Both directions sample exactly the same time map.
      const raw=.14+.86*Math.max(0,(p-.035)/.965)
      let mapped=1
      for(let i=1;i<BEAT_ANCHORS.length-1;i++){
        const a=BEAT_ANCHORS[i], b=BEAT_ANCHORS[i+1]
        if(raw<=b){
          const t=Math.max(0,Math.min(1,((raw-a)/(b-a)-.12)/.76))
          mapped=a+(b-a)*t
          break
        }
      }
      target=campaign ? mapped : 0
      if(campaign!==wasCampaign){motionDirectorState.cinematicProgress=target;wasCampaign=campaign}
    }
    update()
    motionDirectorState.cinematicProgress=target
    const tick=(_time:number,delta:number)=>{
      const p=motionDirectorState.cinematicProgress
      const next=p+(target-p)*(1-Math.exp(-Math.min(delta,80)/175))
      motionDirectorState.cinematicProgress=Math.abs(next-target)<.00005?target:next
    }
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    const observer=new ResizeObserver(update)
    observer.observe(document.body)
    gsap.ticker.add(tick)
    return()=>{gsap.ticker.remove(tick);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);observer.disconnect()}
  },[reducedMotion])

  const handleSelectPackage = (pkg: SocialPackage) => {
    setPreselectedPackage(`${pkg.name} (${pkg.postsLabel})`)
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <div className="relative bg-[#FAFAFC]">
      {/* Single persistent full-viewport WebGL canvas (GLSL atmospheric background + 7 3D cards) */}
      {useCanvas && (
        <CanvasBoundary onFailure={onFailure}><PersistentCinematicCanvas
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          onReady={onReady}
          onFailure={onFailure}
          onSelectCard={(item) => navigate(`/portfolio/${item.slug}`)}
          onHoverCard={(idx) => {
            if (idx !== null && idx < 7) setActiveDot(idx)
          }}
        /></CanvasBoundary>
      )}

      {/* Lightweight CSS grain + vignette + scroll/pointer tracker */}
      <GlobalAnimatedBackground webglSupported={webglSupported} />

      <main id="main-content" className="relative z-10">
        <CinematicPortfolioStage mode="intro" webglSupported={webglSupported}
          reducedMotion={reducedMotion} isMobile={isMobile} activeDot={activeDot} />
        <TeamSection />
        <ServicesSection />
        <CollaborationsSection />
        <TestimonialsSection />
        <section id="client-work" className="client-marquee-section py-24"><div className="mx-auto max-w-[1440px] px-5 md:px-12">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-[#2347D9]">Client &amp; Collaborations</p>
          <h2 className="section-display mt-3">These are the brands Hasti has worked for.</h2>
          </div><div className="client-marquee" aria-label="Original brand logos from the client portfolio">
            {[CLIENT_LOGOS.slice(0,13),CLIENT_LOGOS.slice(13)].map((row,i)=>
              <div key={i} className="client-marquee-window">
                <div className={`client-marquee-track ${i===1?"reverse":""}`}>
                  {[0,1].map(copy=>
                    <div key={copy} aria-hidden={copy===1} className="client-marquee-group">
                      {row.map(logo=>
                        <img key={logo.slug} src={logo.src} alt={copy===1?"":logo.name}
                          className="client-logo" decoding="async" draggable={false} onError={e=>{const img=e.currentTarget; if(!img.dataset.failed){img.dataset.failed="1";img.src="/assets/client-logos/"+logo.slug+(logo.slug==="aigiri"?".png":".webp")}}} />
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
        <CinematicPortfolioStage mode="campaigns" webglSupported={webglSupported}
          reducedMotion={reducedMotion} isMobile={isMobile} activeDot={activeDot} />
        <SelectedPortfolioSection />
        <CreativeCapabilitiesSection />
        <section id="insights" aria-labelledby="insights-heading" className="mx-auto max-w-[1440px] px-5 py-20 md:px-12 md:py-28">
          <h2 id="insights-heading" className="section-display">Insights</h2>
          {TESTIMONIALS[0].highlightStat && <div className="mt-10">
            <p className="text-[clamp(4rem,12vw,10rem)] font-bold leading-none tracking-[-.07em] text-[#2347D9]">{TESTIMONIALS[0].highlightStat.value}</p>
            <p className="mt-4 text-xl">{TESTIMONIALS[0].highlightStat.label}</p>
            <p className="mt-2 text-sm text-[#62636C]">{TESTIMONIALS[0].highlightStat.attribution}</p>
          </div>}
        </section>
        <PackagesSection onSelectPackage={handleSelectPackage} />

        <ContactSection
          preselectedPackage={preselectedPackage}
          onClearPackage={() => setPreselectedPackage(null)}
        />

        <FooterSection />
      </main>
    </div>
  )
}
