import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { PACKAGES, type SocialPackage } from '../../data/packages'
import './creativePasses.css'

const artwork: Record<SocialPackage['id'],string> = {
 starter:'/assets/canva/services-starter.jpg',
 growth:'/assets/canva/services-growth.jpg',
 premium:'/assets/canva/solevo-grid.jpg',
}
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const index=(i:number)=>String(i+1).padStart(2,'0')

export function CreativePasses({onRequestPricing}:{onRequestPricing:(plan:SocialPackage)=>void}){
 const [active,setActive]=useState(1)
 const [stamp,setStamp]=useState(0)
 const root=useRef<HTMLElement>(null)
 const details=useRef<HTMLDivElement>(null)
 const slots=useRef<(HTMLDivElement|null)[]>([])
 const shells=useRef<(HTMLDivElement|null)[]>([])
 const reduced=useRef(false)
 useEffect(()=>{
  const section=root.current
  if(!section)return
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0
  const draw=()=>{
   frame=0
   if(!section)return
   const bounds=section.getBoundingClientRect()
   if(bounds.bottom<0||bounds.top>innerHeight)return
   slots.current.forEach((slot,i)=>{
    const shell=shells.current[i]
    if(!slot||!shell)return
    const h=innerHeight
    const raw=clamp((h*.98-slot.getBoundingClientRect().top-i*26)/(h*.43))
    const p=reduced.current?1:1-Math.pow(1-raw,3)
    shell.style.setProperty('--rise',((1-p)*85)+'px')
    shell.style.setProperty('--settle',((1-p)*[-10,0,10][i])+'deg')
    shell.style.setProperty('--alpha',String(.25+.75*p))
   })
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)}
  const setup=()=>{reduced.current=media.matches;schedule()}
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule,{passive:true})
  media.addEventListener('change',setup)
  setup()
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',setup)}
 },[])
 const select=(i:number)=>{
  setActive(i)
  setStamp(n=>n+1)
  if(innerWidth<768)requestAnimationFrame(()=>details.current?.scrollIntoView({behavior:reduced.current?'auto':'smooth',block:'start'}))
 }
 const tilt=(e:PointerEvent<HTMLButtonElement>)=>{
  if(reduced.current||e.pointerType==='touch')return
  const b=e.currentTarget,r=b.getBoundingClientRect()
  b.style.setProperty('--rx',((.5-clamp((e.clientY-r.top)/r.height))*6)+'deg')
  b.style.setProperty('--ry',((clamp((e.clientX-r.left)/r.width)-.5)*8)+'deg')
 }
 const reset=(e:PointerEvent<HTMLButtonElement>)=>{
  e.currentTarget.style.setProperty('--rx','0deg')
  e.currentTarget.style.setProperty('--ry','0deg')
 }
 const plan=PACKAGES[active]
 return <section id="packages" ref={root} className="zs-creative-passes" aria-labelledby="creative-passes-title">
  <div className="zs-pass-intro">
   <div><span className="zs-pass-label">05 / Monthly creative partnerships</span><h2 id="creative-passes-title">Your creative <em>pass.</em></h2></div>
   <p>Choose a monthly package based on the content and support your brand needs.</p>
  </div>
  <div className="zs-pass-ticket-stage" aria-label="Choose your creative package">
   <div className="zs-pass-rail">
    {PACKAGES.map((p,i)=><div key={p.id} ref={el=>{slots.current[i]=el}} style={{minWidth:0}}>
     <div ref={el=>{shells.current[i]=el}} className="zs-pass-ticket-shell" style={{'--angle':[-5,0,5][i]+'deg'} as CSSProperties}>
      <button type="button" className={'zs-pass-ticket'+(active===i&&stamp>0?' zs-pass-is-stamping':'')} aria-label={'Explore '+p.name+' package'} aria-pressed={active===i} aria-controls="creative-pass-details" onClick={()=>select(i)} onPointerMove={tilt} onPointerLeave={reset}>
       <span className="zs-pass-ticket-main">
        <span className="zs-pass-ticket-top"><span>ZYNC / CREATIVE PASS</span><span>{index(i)} / 03</span></span>
        <span className="zs-pass-ticket-heading"><span className="zs-pass-name">{p.name}</span><span><span className="zs-pass-number">{p.postsCount}</span><span className="zs-pass-unit">posts / month</span></span></span>
        <span className="zs-pass-artwork"><img src={artwork[p.id]} alt={p.name+' — original campaign example'} loading="lazy" decoding="async"/></span>
       </span>
       <span key={active===i?'stub-'+stamp:'stub'} className="zs-pass-ticket-stub"><span className="zs-pass-barcode" aria-hidden="true"/><span className="zs-pass-stub-action">{active===i?'Selected':'Explore package'}</span></span>
       <span key={active===i?'stamp-'+stamp:'stamp'} className="zs-pass-stamp" aria-hidden="true">PASS SELECTED</span>
      </button>
     </div>
    </div>)}
   </div>
  </div>
  <div ref={details} id="creative-pass-details" className="zs-pass-detail-wrap" aria-label="Selected package details">
   <article key={plan.id+'-'+stamp} className="zs-pass-detail">
    <div><span className="zs-pass-label">Creative pass / {index(active)}</span><h3>{plan.name}</h3><span className="zs-pass-label">{plan.postsLabel}</span><p>{plan.description}</p><span className="zs-pass-label">What's included</span>
     <ul>{plan.inclusions.map((item,i)=><li key={item} style={{'--i':i} as CSSProperties}>{item}</li>)}</ul>
     <button className="zs-pass-cta" type="button" aria-label={'Request pricing for '+plan.name} onClick={()=>onRequestPricing(plan)}>Request pricing ↗</button>
    </div>
    <figure><img src={artwork[plan.id]} alt={plan.name+' — original portfolio campaign example'} loading="lazy" decoding="async"/><figcaption>Original portfolio campaign / illustrative creative work</figcaption></figure>
   </article>
  </div>
 </section>
}
