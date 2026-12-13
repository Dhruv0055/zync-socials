import { Component, useCallback, useEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { GlobalAnimatedBackground } from '../../components/layout/GlobalAnimatedBackground'
import { PersistentCinematicCanvas } from '../../three/PersistentCinematicCanvas'
import { CinematicPortfolioStage } from '../../sections/Hero/CinematicPortfolioStage'
import { SelectedPortfolioSection } from '../../sections/SelectedPortfolio/SelectedPortfolioSection'
import { CreativeCapabilitiesSection } from '../../sections/CreativeCapabilities/CreativeCapabilitiesSection'
import { CollaborationsSection } from '../../sections/Collaborations/CollaborationsSection'
import { StudioSection } from '../../sections/Studio/StudioSection'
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
        <CinematicPortfolioStage
          webglSupported={webglSupported}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          activeDot={activeDot}
        />

        <SelectedPortfolioSection />

        <CreativeCapabilitiesSection />

        <CollaborationsSection />

        <StudioSection />

        <ServicesSection />

        <PackagesSection onSelectPackage={handleSelectPackage} />

        <TeamSection />

        <TestimonialsSection />

        <ContactSection
          preselectedPackage={preselectedPackage}
          onClearPackage={() => setPreselectedPackage(null)}
        />

        <FooterSection />
      </main>
    </div>
  )
}
