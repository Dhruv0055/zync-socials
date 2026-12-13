import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'
import { HERO_CANVA_CARDS, type HeroArtworkItem } from '../../data/canvaPortfolio'
import { CINEMATIC_ARTWORKS, motionDirectorState, sampleCameraKeyframe, sampleCardTransform } from '../../animation/MotionDirector'

interface HeroPortfolioFallbackProps {
  animated: boolean
  onSelectCard: (item: HeroArtworkItem) => void
}

// GPU-independent version: the same keyframes, projected onto persistent DOM artwork.
export function HeroPortfolioFallback({animated,onSelectCard}: HeroPortfolioFallbackProps) {
  const root=useRef<HTMLDivElement>(null)
  const cards=useRef<(HTMLButtonElement|null)[]>([])
  useLayoutEffect(()=>{
    if(!animated || !root.current) return
    const node=root.current
    const camera=new THREE.PerspectiveCamera()
    const pos=new THREE.Vector3(), screen=new THREE.Vector3(), quat=new THREE.Quaternion(), rotation=new THREE.Euler()
    let width=node.clientWidth,height=node.clientHeight
    let last=-1
    const resize=new ResizeObserver(()=>{width=node.clientWidth;height=node.clientHeight;last=-1})
    resize.observe(node)
    const tick=()=>{
      const p=motionDirectorState.cinematicProgress
      if(!width||!height||p===last) return
      last=p
      const k=sampleCameraKeyframe(p)
      camera.aspect=width/height
      camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(k.fov/2))*Math.max(1,1.62/camera.aspect)))
      camera.position.set(k.x,k.y,k.z)
      camera.lookAt(k.x*.35,k.lookY,0)
      camera.updateProjectionMatrix();camera.updateMatrixWorld()
      const focal=height/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)))
      CINEMATIC_ARTWORKS.forEach((_,i)=>{
        const el=cards.current[i]
        if(!el)return
        const {scale,opacity}=sampleCardTransform(i,p,pos,quat)
        screen.copy(pos).project(camera);rotation.setFromQuaternion(quat)
        const img=el.querySelector('img')
        const aspect=img?.naturalWidth&&img.naturalHeight?img.naturalHeight/img.naturalWidth:1.28
        const w=Math.min(scale,3.35/aspect)*focal/Math.max(1,k.z-pos.z)
        // Keep the entire poster visible at readable resting poses.
        const x=(screen.x*.5+.5)*width,y=(.5-screen.y*.5)*height
        el.style.width=`${w}px`
        el.style.height=`${w*aspect}px`
        el.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${-rotation.z}rad)`
        el.style.zIndex=String(Math.round((pos.z+5)*100))
        el.style.opacity=String(opacity)
        el.style.visibility=opacity>.01?'visible':'hidden'
        el.tabIndex=opacity>.75?0:-1
        el.style.pointerEvents=opacity>.75?'auto':'none'
      })
    }
    const onLoad=()=>{last=-1;tick()}
    node.addEventListener('load',onLoad,true)
    tick();gsap.ticker.add(tick)
    return()=>{gsap.ticker.remove(tick);resize.disconnect();node.removeEventListener('load',onLoad,true)}
  },[animated])
  if(!animated)return <div data-testid="webgl-fallback" className="pointer-events-auto flex w-full items-center justify-center gap-1 py-4 md:gap-3">
    {HERO_CANVA_CARDS.map((card,i)=><button key={card.id} type="button" onClick={()=>onSelectCard(card)} className="min-w-0 flex-1 rounded-md bg-white shadow-sm md:rounded-xl" style={{transform:`rotate(${[12,8,4,0,-4,-8,-12][i]}deg)`}}><img src={card.imageUrl} alt={card.altText} className="block h-auto max-h-[32svh] w-full rounded-md object-contain md:rounded-xl"/></button>)}
  </div>
  return <div ref={root} data-testid="webgl-fallback" className="pointer-events-none absolute inset-0 z-[5]">
    {CINEMATIC_ARTWORKS.map((card,i)=><button key={card.id} ref={el=>{cards.current[i]=el}} type="button" tabIndex={-1} onClick={()=>onSelectCard(card)} style={{visibility:'hidden'}} className="absolute left-0 top-0 rounded-xl bg-white shadow-lg will-change-transform"><img src={card.imageUrl} alt={card.altText} draggable={false} className="block h-full w-full rounded-xl object-contain"/></button>)}
  </div>
}
