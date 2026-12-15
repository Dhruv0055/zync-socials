import { useEffect, useRef, useState } from 'react'
import { CLIENT_LOGOS } from '../../data/clientLogos'
import './goodCompany.css'
import { prepareCompanyLogo } from './prepareCompanyLogo'

function Logo({logo}:{logo:typeof CLIENT_LOGOS[number]}){
 const [fallback,setFallback]=useState(0)
 const [cleaned,setCleaned]=useState<string|null>(null)
 const cleanFailed=useRef(false)
 const source=fallback===0?logo.src:'/assets/client-logos/'+logo.slug+(logo.slug==='aigiri'?'.png':'.webp')
 return <div className="zs-company-logo">{fallback>=2?<span>{logo.name}</span>:<img loading="lazy" decoding="async" alt={logo.name} src={cleaned||source} onLoad={event=>{
   if(cleaned||cleanFailed.current)return
   const result=prepareCompanyLogo(event.currentTarget)
   if(result)setCleaned(result)
 }} onError={()=>{
   if(cleaned){cleanFailed.current=true;setCleaned(null);return}
   setFallback(v=>v+1)
 }} draggable={false}/>}</div>
}
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const smooth=(x:number)=>{const t=clamp(x);return t*t*(3-2*t)}

export function GoodCompany(){
 const root=useRef<HTMLElement>(null)
 const stage=useRef<HTMLDivElement>(null)
 const grid=useRef<HTMLDivElement>(null)
 const type=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const section=root.current, panel=stage.current, logos=grid.current, title=type.current
  if(!section||!panel||!logos||!title)return
  const tiles=Array.from(logos.children) as HTMLElement[]
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
  const compact=window.matchMedia('(max-height: 590px), (max-width: 767px) and (max-height: 690px)')
  const mobile=window.matchMedia('(max-width: 767px)')
  let raf=0,last=0,pos=1,goal=1,enabled=false
  const paint=(p:number)=>{
   const retreat=smooth(p/.62)
   title.style.opacity=String(.82-.755*retreat)
   title.style.transform='translate3d(0,'+(-retreat*9)+'px,0) scale('+(1+retreat*.14)+')'
   const cols=mobile.matches?5:6
   tiles.forEach((tile,i)=>{
    const row=Math.floor(i/cols),col=i%cols
    const amount=smooth((p-(.17+row*.07+col*.022))/.43)
    tile.style.opacity=String(amount)
    tile.style.transform='translate3d(0,'+((1-amount)*(mobile.matches?22:42))+'px,0)'
   })
  }
  const read=()=>{
   if(!enabled)return 1
   const travel=section.offsetHeight-panel.offsetHeight
   const nav=mobile.matches?60:76
   return travel>0?clamp((nav-section.getBoundingClientRect().top)/travel):1
  }
  const tick=(now:number)=>{
   raf=0
   const dt=last?Math.min(.05,(now-last)/1000):1/60
   last=now
   goal=read()
   pos=Math.abs(pos-goal)<.0005?goal:pos+(goal-pos)*(1-Math.exp(-dt*16))
   paint(pos)
   if(Math.abs(pos-goal)>.0005)schedule();else last=0
  }
  const schedule=()=>{if(enabled&&!raf)raf=requestAnimationFrame(tick)}
  const configure=()=>{
   cancelAnimationFrame(raf);raf=0;last=0
   enabled=!reduce.matches&&!compact.matches&&!mobile.matches
   section.classList.toggle('zs-company-motion',enabled)
   pos=goal=read();paint(pos)
  }
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',configure,{passive:true})
  reduce.addEventListener('change',configure)
  compact.addEventListener('change',configure)
  mobile.addEventListener('change',configure)
  configure()
  return()=>{
   cancelAnimationFrame(raf)
   window.removeEventListener('scroll',schedule)
   window.removeEventListener('resize',configure)
   reduce.removeEventListener('change',configure)
   compact.removeEventListener('change',configure)
   mobile.removeEventListener('change',configure)
   section.classList.remove('zs-company-motion')
  }
 },[])
 return <section ref={root} id="client-work" className="zs-company" aria-labelledby="zs-company-heading">
  <div ref={stage} className="zs-company-stage">
   <header className="zs-company-heading">
    <div><p className="archive-label">02 / Brand experience</p><h2 id="zs-company-heading">Good <em>Company.</em></h2></div>
    <p>Selected brands from Hasti’s professional portfolio, including client work and individual projects.</p>
   </header>
   <div className="zs-company-composition">
    <div ref={type} className="zs-company-type" aria-hidden="true">GOOD<br/>COMPANY.</div>
    <div ref={grid} className="zs-company-grid" aria-label="Brands featured in the portfolio">{CLIENT_LOGOS.map(logo=><Logo key={logo.slug} logo={logo}/>)}</div>
   </div>
  </div>
 </section>
}
