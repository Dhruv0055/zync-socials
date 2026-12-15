import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'
import './archiveShelf.css'

const projects=CANVA_CASE_STUDIES
const n=projects.length
const copies=4
const count=n*copies
const mod=(v:number,m:number)=>((v%m)+m)%m
const smooth=(v:number)=>v*v*(3-2*v)
const pad=(v:number)=>String(v).padStart(2,'0')

export function ArchiveShelf(){
 const root=useRef<HTMLElement>(null)
 const stage=useRef<HTMLDivElement>(null)
 const dialog=useRef<HTMLDialogElement>(null)
 const faces=useRef<(HTMLButtonElement|null)[]>([])
 const target=useRef(n*2+3)
 const position=useRef(target.current)
 const current=useRef(mod(target.current,n))
 const dragging=useRef<{x:number;t:number;moved:boolean;id:number}|null>(null)
 const suppressClick=useRef(false)
 const lastTrigger=useRef<HTMLElement|null>(null)
 const [active,setActive]=useState(current.current)
 const [open,setOpen]=useState<number|null>(null)
 const [direction,setDirection]=useState(1)
 const reduced=useRef(false)
 const wake=useRef<()=>void>(()=>{})
 const caption=projects[active]
 const chosen=open===null?null:projects[open]
 const step=(d:number)=>{target.current=Math.round(target.current)+d;wake.current()}
 const reveal=(i:number,el?:HTMLElement)=>{
   lastTrigger.current=el??document.activeElement as HTMLElement
   setOpen(i)
 }
 const close=()=>{dialog.current?.close();setOpen(null);lastTrigger.current?.focus()}
 useEffect(()=>{
   const media=window.matchMedia('(prefers-reduced-motion: reduce)')
   const change=()=>{reduced.current=media.matches}
   change();media.addEventListener('change',change)
   let raf=0,last=0,h=360,depth=190,w=60,uMax=450,gap=12
   const mobile=matchMedia('(max-width:767px)')
   let visible=true
   const schedule=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}}
   wake.current=schedule
   const measure=()=>{
     if(!stage.current)return
     h=stage.current.clientHeight
     depth=h*.68;w=h*.17;gap=h*.026
     uMax=h*(window.innerWidth<768?1.05:1.55)
     schedule()
   }
   const resize=new ResizeObserver(measure)
   if(stage.current)resize.observe(stage.current)
   const tick=(now:number)=>{
     raf=0
     if(mobile.matches&&!visible)return
     const dt=Math.min(.05,(now-(last||now))/1000);last=now
     if(reduced.current)position.current=target.current
     else position.current+=(target.current-position.current)*(1-Math.exp(-(dragging.current?.moved?18:6)*dt))
     if(Math.abs(target.current-position.current)<.001)position.current=target.current
     if(Math.abs(position.current)>count*6){const shift=Math.trunc(position.current/count)*count;position.current-=shift;target.current-=shift}
     const s=position.current
     const index=mod(Math.round(s),n)
     if(index!==current.current){setDirection(target.current-s>=0?1:-1);current.current=index;setActive(index)}
     const P=1400
     const width=stage.current?.clientWidth??window.innerWidth
     faces.current.forEach((el,i)=>{
       if(!el)return
       const r=mod(i-s+count/2,count)-count/2
       const a=Math.abs(r), o=smooth(Math.max(0,1-a))
       const B=a<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5
       const u=r*(w+gap)+(depth-w+gap*1.4)*B
       const scale=1/(1+Math.pow(Math.abs(u)/uMax,1.6))
       let integral=0
       const du=Math.abs(u)/20
       for(let j=0;j<20;j++)integral+=du/(1+Math.pow((j+.5)*du/uMax,1.6))
       const screenX=Math.sign(u)*integral
       const visible=Math.abs(u)<uMax*2.5&&Math.abs(screenX)<width*.57
       const z=P*(1-1/scale)+o*h*.08
       const x=screenX/scale
       const y=(h*.13*(1-scale)-o*h*.025)/scale
       const angle=Math.sign(u)*Math.min(1,Math.abs(u)/uMax)*24*(1-o)-90*o
       el.style.visibility=visible?'visible':'hidden'
       el.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+angle+'deg)'
       el.style.zIndex=String(Math.round(3000+z))
       el.style.setProperty('--shade',String(Math.min(.55,(1-scale)*.44)))
       el.style.setProperty('--spine',w+'px')
       el.style.setProperty('--cover',depth+'px')
       el.style.setProperty('--tape-height',h+'px')
       const focused=a<.5
       el.tabIndex=focused?0:-1
       el.setAttribute('aria-hidden',visible?'false':'true')
     })
     if(!mobile.matches||Math.abs(target.current-position.current)>.0005)raf=requestAnimationFrame(tick)
   }
   const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible||!mobile.matches)schedule()})
   if(root.current)observer?.observe(root.current)
   mobile.addEventListener('change',schedule)
   measure();schedule()
   return()=>{cancelAnimationFrame(raf);observer?.disconnect();resize.disconnect();media.removeEventListener('change',change);mobile.removeEventListener('change',schedule);wake.current=()=>{}}
 },[])
 useEffect(()=>{
   if(open===null)return
   const node=dialog.current
   if(!node)return
   if(!node.open)node.showModal()
   const trigger=lastTrigger.current?.getBoundingClientRect()
   if(trigger&&!reduced.current){
     const rect=lastTrigger.current?.querySelector('.archive-cover')?.getBoundingClientRect()??trigger
     const t=Math.max(0,rect.top),r=Math.max(0,window.innerWidth-rect.right),b=Math.max(0,window.innerHeight-rect.bottom),l=Math.max(0,rect.left)
     node.animate([{clipPath:'inset('+t+'px '+r+'px '+b+'px '+l+'px round 2px)'},{clipPath:'inset(0px)'}],{duration:800,easing:'cubic-bezier(.76,0,.18,1)'})
   }
 },[open])
 useEffect(()=>{
   const el=stage.current
   if(!el)return
   let timer=0
   const wheel=(e:WheelEvent)=>{
     if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&!e.shiftKey)return
     e.preventDefault();target.current+=(e.deltaX||e.deltaY)*.012;wake.current()
     window.clearTimeout(timer);timer=window.setTimeout(()=>{target.current=Math.round(target.current);wake.current()},140)
   }
   el.addEventListener('wheel',wheel,{passive:false})
   return()=>{el.removeEventListener('wheel',wheel);window.clearTimeout(timer)}
 },[])
 return <section ref={root} id="selected-portfolio" className="archive-hero" aria-labelledby="archive-title">
   <div className="archive-kicker"><span>Independent creative studio</span><span>Surat · India / Portfolio 2026</span></div>
   <div className="archive-halftone" aria-hidden="true"><span>GOOD<br/>WORK.</span><span>MADE<br/>TO MOVE.</span></div>
   <h1 id="archive-title" className="archive-title">Good work.<br/><em>Made to move.</em></h1>
   <div className="archive-shelf" ref={stage} role="group" aria-label="Interactive project archive. Use left and right arrow keys to browse."
      onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}}
      onPointerDown={e=>{if(e.button!==0)return;dragging.current={x:e.clientX,t:target.current,moved:false,id:e.pointerId};suppressClick.current=false}}
      onPointerMove={e=>{const d=dragging.current;if(!d||d.id!==e.pointerId)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5&&!d.moved){d.moved=true;stage.current?.setPointerCapture(e.pointerId)}if(d.moved){target.current=d.t-dx/(Math.max(40,(stage.current?.clientHeight??350)*.196));suppressClick.current=true;wake.current()}}}
      onPointerUp={()=>{if(dragging.current?.moved)target.current=Math.round(target.current);dragging.current=null;wake.current()}}
      onPointerCancel={()=>{target.current=Math.round(target.current);dragging.current=null;wake.current()}}>
      <div className="archive-floor" aria-hidden="true"/>
      <div className="archive-stage">
        {Array.from({length:count},(_,i)=>{
          const p=projects[i%n]
          return <button type="button" key={i} ref={el=>{faces.current[i]=el}} className="archive-tape" aria-label={p.name+' — '+p.category} tabIndex={-1}
            onClick={e=>{if(suppressClick.current){suppressClick.current=false;return}const r=mod(i-position.current+count/2,count)-count/2;if(Math.abs(r)<.5&&Math.abs(target.current-position.current)<.35)reveal(i%n,e.currentTarget);else{target.current=Math.round(position.current+r);wake.current()}}}>
            <span className="archive-spine" style={{backgroundColor:p.palette.accent}}><img src={p.coverImage} alt="" draggable={false}/><span>{p.name}</span><small>ZS / {pad(i%n+1)}</small></span>
            <span className="archive-cover"><img src={p.coverImage} alt="" draggable={false}/><span className="archive-cover-mark">ZS / {pad(i%n+1)}</span></span>
          </button>
        })}
      </div>
   </div>
   <div className="archive-caption">
     <button className="archive-arrow" type="button" onClick={()=>step(-1)} aria-label="Previous project">⟵</button>
     <div aria-live="polite" className="archive-caption-mask">
       <div key={active} className={'archive-caption-in '+(direction<0?'reverse':'')}>
         <p className="archive-index">CASE STUDY / {pad(active+1)} — {pad(n)}</p>
         <h2>{caption.name}</h2><p className="archive-category">{caption.category} <span>—</span> <button type="button" onClick={e=>reveal(active,e.currentTarget)}>Open project ↗</button></p>
       </div>
     </div>
     <button className="archive-arrow" type="button" onClick={()=>step(1)} aria-label="Next project">⟶</button>
   </div>
   <dialog ref={dialog} className="archive-detail" onCancel={e=>{e.preventDefault();close()}} aria-labelledby="archive-detail-title">
     {chosen&&<><div className="archive-detail-bar"><button type="button" onClick={close}>✕ &nbsp; Close project</button><span>ZYNC SOCIALS — PROJECT ARCHIVE</span></div><div className="archive-detail-grid"><div className="archive-detail-copy"><p className="archive-index">{chosen.category} / {chosen.number}</p><h2 id="archive-detail-title">{chosen.name}</h2><p className="archive-detail-credit">{chosen.relationship}</p><p className="archive-detail-objective">{chosen.objective}</p><p>{chosen.visualDirection}</p><div className="archive-detail-tags">{chosen.deliverables.map(d=><span key={d}>{d}</span>)}</div><Link onClick={close} to={'/portfolio/'+chosen.slug} className="archive-outline">View full case study ↗</Link></div><div className="archive-detail-art"><img src={chosen.coverImage} alt={chosen.name+' original campaign artwork'}/></div></div></>}
   </dialog>
 </section>
}
