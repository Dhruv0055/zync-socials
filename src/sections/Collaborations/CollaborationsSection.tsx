import { useLayoutEffect, useRef, useState } from 'react'
import { CREATOR_COLLABORATIONS, type BrandCollaboration } from '../../data/collaborations'
import './collaborationRibbons.css'

const officialLogos: Record<string,string> = {"Fanta":"/assets/official-logos/fanta.jpg","Lenskart":"/assets/official-logos/lenskart.svg","Maybelline":"/assets/official-logos/maybelline.svg","Birds of Paradyes":"/assets/official-logos/birds-of-paradyes.png","GIVA":"/assets/official-logos/giva.png","Himalaya":"/assets/official-logos/himalaya.png","Dot & Key":"/assets/official-logos/dot-and-key.svg","Sanfe":"/assets/official-logos/sanfe.png","Spykar":"/assets/official-logos/spykar.png","Loveearth":"/assets/official-logos/loveearth.png","Azah":"/assets/official-logos/azah.png","SUGAR":"/assets/official-logos/sugar.png","WOW Skin Care":"/assets/official-logos/wow-skin-care.webp","Be Bodywise":"/assets/official-logos/be-bodywise.png"}
const groups=Array.from({length:3},(_,row)=>CREATOR_COLLABORATIONS.filter((_,i)=>i%3===row))
const clamp=(v:number)=>Math.min(1,Math.max(0,v))

function BrandMark({brand,moving=false}:{brand:BrandCollaboration;moving?:boolean}){
 const [failed,setFailed]=useState(false)
 const visual=officialLogos[brand.name]&&!failed
  ? <img src={officialLogos[brand.name]} alt={brand.name} decoding="async" draggable={false} onError={()=>setFailed(true)}/>
  : <span className="zs-collab-word">{brand.name}</span>
 return brand.portfolioUrl
  ? <a className="zs-collab-mark" href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={brand.name+' — original campaign'} tabIndex={moving?-1:undefined}>{visual}</a>
  : <span className="zs-collab-mark">{visual}</span>
}

export function CollaborationsSection(){
 const root=useRef<HTMLElement>(null)
 const track=useRef<HTMLDivElement>(null)
 const stage=useRef<HTMLDivElement>(null)
 const belts=useRef<(HTMLDivElement|null)[]>([])
 const [copies,setCopies]=useState(2)
 useLayoutEffect(()=>{
  const section=root.current, path=track.current, panel=stage.current
  if(!section||!path||!panel)return
  const mobile=matchMedia('(max-width:767px)')
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const compact=matchMedia('(max-height:600px), (max-width:767px) and (max-height:720px)')
  let raf=0,enabled=false
  const paint=()=>{
   raf=0
   if(!enabled)return
   const nav=mobile.matches?60:76
   const distance=Math.max(1,path.offsetHeight-panel.offsetHeight)
   const p=clamp((nav-path.getBoundingClientRect().top)/distance)
   const cell=mobile.matches?128:175
   belts.current.forEach((belt,i)=>{
    if(!belt)return
    const span=groups[i].length*cell
    const phase=span*(i===1?.42:.15*i)
    const x=((phase+p*span*(i===1?-1:1))%span+span)%span
    belt.style.transform='translate3d('+(-x).toFixed(2)+'px,0,0)'
   })
  }
  const schedule=()=>{if(enabled&&!raf)raf=requestAnimationFrame(paint)}
  const configure=()=>{
   enabled=!reduce.matches&&!compact.matches
   section.classList.toggle('zs-collab-motion',enabled)
   const cell=mobile.matches?128:175
   const smallest=Math.min(...groups.map(g=>g.length))
   // Extra complete groups cover the viewport, including the offscreen edges.
   setCopies(Math.max(2,Math.ceil((section.clientWidth+320)/(smallest*cell))+1))
   if(enabled)paint()
  }
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',configure,{passive:true})
  reduce.addEventListener('change',configure)
  compact.addEventListener('change',configure)
  configure()
  return()=>{
   cancelAnimationFrame(raf)
   window.removeEventListener('scroll',schedule)
   window.removeEventListener('resize',configure)
   reduce.removeEventListener('change',configure)
   compact.removeEventListener('change',configure)
   section.classList.remove('zs-collab-motion')
  }
 },[])
 return <section ref={root} id="collaborations" className="zs-collab" aria-labelledby="collaborations-heading">
  <div ref={track} className="zs-collab-track">
   <div ref={stage} className="zs-collab-stage">
    <div className="zs-collab-heading">
     <div><p className="archive-label">{CREATOR_COLLABORATIONS.length} creator collaborations</p><h2 id="collaborations-heading">Creator<br/><em>Collaborations.</em></h2></div>
     <p>Explore creator collaborations from the original portfolio across fashion, beauty, food, technology and entertainment.</p>
    </div>
    <div className="zs-collab-scene" aria-hidden="true">
     {groups.map((group,i)=><div key={i} className="zs-collab-band"><div ref={el=>{belts.current[i]=el}} className="zs-collab-belt">{Array.from({length:copies},(_,copy)=><div key={copy} className="zs-collab-copy">{group.map(brand=><BrandMark key={brand.name} brand={brand} moving/>)}</div>)}</div></div>)}
    </div>
    <div className="zs-collab-static" data-testid="collaborations-static-grid">{CREATOR_COLLABORATIONS.map(brand=><BrandMark key={brand.name} brand={brand}/>)}</div>
   </div>
  </div>
  <details className="zs-collab-browse"><summary>Browse all {CREATOR_COLLABORATIONS.length} collaborations</summary><div className="zs-collab-browse-list">{CREATOR_COLLABORATIONS.map(brand=>brand.portfolioUrl?<a key={brand.name} href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer">{brand.name}</a>:<span key={brand.name}>{brand.name}</span>)}</div></details>
 </section>
}
