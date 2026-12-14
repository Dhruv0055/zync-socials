import { useLayoutEffect, useRef, useState } from 'react'
import { CREATOR_COLLABORATIONS, type BrandCollaboration } from '../../data/collaborations'
import './collaborationRibbons.css'

const officialLogos: Record<string,string> = {"Fanta":"/assets/official-logos/fanta.jpg","Lenskart":"/assets/official-logos/lenskart.svg","Maybelline":"/assets/official-logos/maybelline.svg","Birds of Paradyes":"/assets/official-logos/birds-of-paradyes.png","GIVA":"/assets/official-logos/giva.png","Himalaya":"/assets/official-logos/himalaya.png","Dot & Key":"/assets/official-logos/dot-and-key.svg","Sanfe":"/assets/official-logos/sanfe.png","Spykar":"/assets/official-logos/spykar.png","Loveearth":"/assets/official-logos/loveearth.png","Azah":"/assets/official-logos/azah.png","SUGAR":"/assets/official-logos/sugar.png","WOW Skin Care":"/assets/official-logos/wow-skin-care.webp","Be Bodywise":"/assets/official-logos/be-bodywise.png","Burger King":"/assets/official-logos/burger-king.png","Tanishq":"/assets/official-logos/tanishq.svg","MARS":"/assets/official-logos/mars-cosmetics.png","Women's Premier League":"/assets/official-logos/wpl.png","Myntra":"/assets/official-logos/myntra.svg","Pizza Hut":"/assets/official-logos/pizza-hut.svg","OnePlus":"/assets/official-logos/oneplus.svg","OPPO":"/assets/official-logos/oppo.svg","Garnier":"/assets/official-logos/garnier.png","PVR INOX":"/assets/official-logos/pvr-inox.svg","Coke Studio":"/assets/official-logos/coke-studio.png","Enrich Salon":"/assets/official-logos/enrich.svg","Miniso":"/assets/official-logos/miniso.svg","Yousta":"/assets/official-logos/yousta.jpg","Intune":"/assets/official-logos/intune.png","OutZidr":"/assets/official-logos/outzidr.svg","Starbucks":"/assets/official-logos/starbucks.png","Rapido":"/assets/official-logos/rapido.svg","Realme":"/assets/official-logos/realme.svg","Apollo Pharmacy":"/assets/official-logos/apollo-pharmacy.svg","Thums Up":"/assets/official-logos/thums-up.png","Pond's":"/assets/official-logos/ponds.png","Nykaa":"/assets/official-logos/nykaa.svg","Oreo":"/assets/official-logos/oreo.webp"}
const groups=Array.from({length:3},(_,row)=>CREATOR_COLLABORATIONS.filter((_,i)=>i%3===row))

function BrandMark({brand,moving=false}:{brand:BrandCollaboration;moving?:boolean}){
 const [failed,setFailed]=useState(false)
 const visual=officialLogos[brand.name]&&!failed
  ? <img src={officialLogos[brand.name]} alt={brand.name} style={brand.name==="MARS"?{filter:"brightness(0)"}:undefined} decoding="async" draggable={false} onError={()=>setFailed(true)}/>
  : <span className="zs-collab-word">{brand.name}</span>
 return brand.portfolioUrl
  ? <a className="zs-collab-mark" href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={brand.name+' — original campaign'} tabIndex={moving?-1:undefined}>{visual}</a>
  : <span className="zs-collab-mark">{visual}</span>
}

export function CollaborationsSection(){
 const root=useRef<HTMLElement>(null)
 const belts=useRef<(HTMLDivElement|null)[]>([])
 const [copies,setCopies]=useState(2)
 const [paused,setPaused]=useState(false)
 useLayoutEffect(()=>{
  const section=root.current
  if(!section)return
  const mobile=matchMedia('(max-width:767px)')
  const reduce=matchMedia('(prefers-reduced-motion:reduce)')
  let visible=true
  const speeds=[70,62,78]
  const configure=()=>{
   const cell=mobile.matches?128:175
   const smallest=Math.min(...groups.map(g=>g.length))
   setCopies(Math.max(2,Math.ceil((section.clientWidth+320)/(smallest*cell))+1))
   belts.current.forEach((belt,i)=>{
    if(!belt)return
    const span=groups[i].length*cell
    belt.style.setProperty('--zs-loop-distance',(-span)+'px')
    belt.style.setProperty('--zs-loop-duration',(span/speeds[i])+'s')
   })
   section.classList.toggle('zs-collab-motion',!reduce.matches)
   section.classList.toggle('zs-collab-offscreen',!visible)
  }
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting
   section.classList.toggle('zs-collab-offscreen',!visible)
  }):null
  observer?.observe(section)
  window.addEventListener('resize',configure,{passive:true})
  reduce.addEventListener('change',configure)
  configure()
  return()=>{
   observer?.disconnect()
   window.removeEventListener('resize',configure)
   reduce.removeEventListener('change',configure)
   section.classList.remove('zs-collab-motion','zs-collab-offscreen')
  }
 },[])
 return <section ref={root} id="collaborations" className="zs-collab" data-paused={paused} aria-labelledby="collaborations-heading">
  <div className="zs-collab-track">
   <div className="zs-collab-stage">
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
  <div className="zs-collab-tools"><details className="zs-collab-browse"><summary>Browse all {CREATOR_COLLABORATIONS.length} collaborations</summary><div className="zs-collab-browse-list">{CREATOR_COLLABORATIONS.map(brand=>brand.portfolioUrl?<a key={brand.name} href={brand.portfolioUrl} target="_blank" rel="noopener noreferrer">{brand.name}</a>:<span key={brand.name}>{brand.name}</span>)}</div></details><button className="zs-collab-pause" type="button" aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?"Resume motion":"Pause motion"}</button></div>
 </section>
}
