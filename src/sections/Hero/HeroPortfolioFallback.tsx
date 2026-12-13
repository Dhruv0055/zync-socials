import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'
import { HERO_CANVA_CARDS, type HeroArtworkItem } from '../../data/canvaPortfolio'
import { artworkHeightLimit, campaignFrame, CINEMATIC_ARTWORKS, motionDirectorState, sampleCameraKeyframe, sampleCardTransform, sampleCampaignLane } from '../../animation/MotionDirector'

interface HeroPortfolioFallbackProps {
  animated: boolean
  fixedProgress?: number
  onSelectCard: (item: HeroArtworkItem) => void
}

// GPU-independent version: the same keyframes, projected onto persistent DOM artwork.
export function HeroPortfolioFallback({animated,fixedProgress,onSelectCard}: HeroPortfolioFallbackProps) {
  const root=useRef<HTMLDivElement>(null)
  const cards=useRef<(HTMLButtonElement|null)[]>([])
  useLayoutEffect(()=>{
    if(!animated || !root.current) return
    const node=root.current
    const camera=new THREE.PerspectiveCamera()
    const pos=new THREE.Vector3(), screen=new THREE.Vector3(), quat=new THREE.Quaternion(), rotation=new THREE.Euler()
    let width=node.clientWidth,height=node.clientHeight
    let last=-1, lastIntro=-1
    const resize=new ResizeObserver(()=>{width=node.clientWidth;height=node.clientHeight;last=-1})
    resize.observe(node)
    const tick=()=>{
      const p=fixedProgress??Math.max(.14,motionDirectorState.cinematicProgress)
      const intro=Math.max(motionDirectorState.introProgress,Math.min(1,p*5))
      if(!width||!height||(p===last && intro===lastIntro)) return
      last=p;lastIntro=intro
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
        const portrait=width/height<1.05
        const compact=width/height<1.25 || height<=540
        const campaignMix=THREE.MathUtils.smoothstep(p,0.14,0.27)
        const introT=THREE.MathUtils.smoothstep(intro,0,1)
        const sizeFactor=portrait?1+campaignMix*0.85:compact?1+campaignMix*0.15:1
        const maxWidth=width*(portrait?0.32+campaignMix*0.24:0.60)
        const maxHeight=height*(portrait?0.24+campaignMix*0.21:compact?0.49:0.68)
        let w=Math.min(Math.min(scale,artworkHeightLimit(p)/aspect)*focal/Math.max(1,k.z-pos.z)*sizeFactor,maxWidth,maxHeight/aspect)
        // Keep the entire poster visible at readable resting poses.
        const px=(screen.x*.5+.5)*width,py=(.5-screen.y*.5)*height
        const rawX=width/2+(px-width/2)*(portrait?1-campaignMix*.26:1)
        const rawY=py+(1-introT)*Math.min(70,height*.09)
        const frame=campaignFrame(p,width,height)
        const sin=Math.abs(Math.sin(rotation.z)),cos=Math.abs(Math.cos(rotation.z))
        const halfX=(cos+sin*aspect)*w/2,halfY=(sin+cos*aspect)*w/2
        const pad=5
        const l=width*frame.edge+pad,r=width*(1-frame.edge)-pad
        const t=height*frame.top+pad,b=height*frame.bottom-pad
        const fit=Math.min(1,(r-l)/(2*Math.max(halfX,1)),(b-t)/(2*Math.max(halfY,1)))
        const factor=THREE.MathUtils.lerp(1,fit,frame.mix)
        w*=factor
        const x=THREE.MathUtils.lerp(rawX,THREE.MathUtils.clamp(rawX,l+halfX*fit,r-halfX*fit),frame.mix)
        const y=THREE.MathUtils.lerp(rawY,THREE.MathUtils.clamp(rawY,t+halfY*fit,b-halfY*fit),frame.mix)
        if(p>=.14){
          const lane=sampleCampaignLane(i,p,width,height)
          const laneWidth=Math.min(lane.width,lane.height/aspect)
          el.style.width=`${laneWidth}px`
          el.style.height=`${laneWidth*aspect}px`
          el.style.transform=`translate3d(${lane.centerX*width}px,${lane.centerY*height}px,0) translate(-50%,-50%)`
          el.style.opacity=String(lane.opacity)
          el.style.visibility=laneWidth>.1&&lane.opacity>.002?'visible':'hidden'
          el.tabIndex=lane.opacity>.9&&laneWidth>30?0:-1
          el.style.pointerEvents=lane.opacity>.9&&laneWidth>30?'auto':'none'
          return
        }
        el.style.width=`${w}px`
        el.style.height=`${w*aspect}px`
        el.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${-rotation.z}rad)`
        el.style.zIndex=String(Math.round((pos.z+5)*100))
        el.style.opacity=String(opacity*introT)
        el.style.visibility=opacity*introT>.005?'visible':'hidden'
        el.tabIndex=opacity>.75?0:-1
        el.style.pointerEvents=opacity>.75?'auto':'none'
      })
    }
    const onLoad=()=>{last=-1;tick()}
    node.addEventListener('load',onLoad,true)
    tick();gsap.ticker.add(tick)
    return()=>{gsap.ticker.remove(tick);resize.disconnect();node.removeEventListener('load',onLoad,true)}
  },[animated,fixedProgress])
  if(!animated)return <div data-testid="webgl-fallback" className="pointer-events-auto flex w-full items-center justify-center gap-1 py-4 md:gap-3">
    {HERO_CANVA_CARDS.map((card,i)=><button key={card.id} type="button" onClick={()=>onSelectCard(card)} className="min-w-0 flex-1 bg-transparent" style={{transform:`rotate(${[12,8,4,0,-4,-8,-12][i]}deg)`}}><img src={card.imageUrl} alt={card.altText} className="block h-auto max-h-[32svh] w-full object-contain"/></button>)}
  </div>
  return <div ref={root} data-testid="webgl-fallback" className="pointer-events-none absolute inset-0 z-[5] overflow-clip">
    {CINEMATIC_ARTWORKS.map((card,i)=><button key={card.id} ref={el=>{cards.current[i]=el}} type="button" tabIndex={-1} onClick={()=>onSelectCard(card)} style={{visibility:'hidden'}} className="absolute left-0 top-0 bg-transparent will-change-transform"><img src={card.imageUrl} alt={card.altText} draggable={false} className="block h-full w-full object-contain"/></button>)}
  </div>
}
