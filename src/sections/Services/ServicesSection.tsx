import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './servicesFilmstrip.css'

const SERVICES = [
  { title: 'Brand Identity Design', image: '/assets/canva/zync-mockup-icecream.png', alt: 'Original Zync brand identity artwork', description: 'From strategy to visual systems, we build brands with personality and purpose.' },
  { title: 'Social Media Content Creation', image: '/assets/canva/artisans-sharing.jpg', alt: 'The Artisans Table original lifestyle creative', description: 'Platform-native content that connects, engages and converts.' },
  { title: 'Presentation & Visual Design', image: '/assets/canva/nuno-saree.png', alt: 'Nuno Clothing original editorial creative', description: 'Visual systems and creative assets that communicate with impact.' },
  { title: 'Marketing Campaign Support', image: '/assets/canva/jkshah-mothers-day.jpg', alt: 'JK Shah Classes original campaign artwork', description: 'Creative direction and execution support for brand campaigns.' },
  { title: 'Creative Strategy Development', image: '/assets/canva/hazelwolf-patience.png', alt: 'Hazelwolf original editorial creative', description: 'Big-picture thinking, creative direction and brand growth strategy.' },
] as const
const N = SERVICES.length
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max,n))
const number = (n: number) => String(n + 1).padStart(2,'0')

export function ServicesSection() {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const choose = useRef<(i: number) => void>(()=>{})
  const [active,setActive] = useState(0)

  useLayoutEffect(()=>{
    const root=section.current, sticky=stage.current, track=rail.current, windowEl=viewport.current
    if(!root||!sticky||!track||!windowEl)return
    const mobile=window.matchMedia('(max-width: 767px)')
    const compact=window.matchMedia('(max-height: 540px) and (orientation: landscape)')
    let pos=0, goal=0, current=-1, raf=0, last=0, top=0, travel=0, W=0, baseW=0, wideW=0, baseH=0, wideH=0, gap=10
    let drag:{x:number;y:number;start:number;id:number;horizontal:boolean}|null=null
    let suppressUntil=0
    const isStatic=()=>reduce||compact.matches
    const paint=()=>{
      const lo=Math.floor(pos), hi=Math.min(N-1,lo+1)
      const t=pos-lo, eased=t*t*(3-2*t)
      let x=mobile.matches ? (W-baseW)/2-pos*(baseW+gap) : 0
      if(!isStatic()) {
        cards.current.forEach((card,i)=>{
          if(!card)return
          const a=(i===lo?1-eased:0)+(i===hi?eased:0)
          const w=baseW+(wideW-baseW)*a, h=baseH+(wideH-baseH)*a
          card.style.width=w.toFixed(2)+'px'
          card.style.height=h.toFixed(2)+'px'
          card.style.transform='translate3d('+x.toFixed(2)+'px,'+((wideH-h)/2).toFixed(2)+'px,0)'
          x+=w+gap
        })
      }
      const next=clamp(Math.round(pos),0,N-1)
      if(next!==current){current=next;setActive(next)}
      if(progress.current)progress.current.style.transform='scaleX('+pos/(N-1)+')'
    }
    const tick=(now:number)=>{
      raf=0
      const dt=last?Math.min(.05,(now-last)/1000):1/60
      last=now
      const delta=goal-pos
      pos=reduce||Math.abs(delta)<.002?goal:pos+delta*(1-Math.exp(-dt*14))
      paint()
      if(Math.abs(goal-pos)>.002)schedule();else last=0
    }
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(tick)}
    const readScroll=()=>{
      if(drag?.horizontal||isStatic()||travel<=0)return
      const next=clamp((window.scrollY-top)/travel,0,1)*(N-1)
      if(Math.abs(next-goal)>.0001){goal=next;schedule()}
    }
    const measure=()=>{
      W=track.clientWidth
      gap=mobile.matches?10:clamp(W*.009,7,12)
      baseW=mobile.matches?Math.min(340,W*.75):Math.max(1,(W-gap*(N-1))/(N-1+1.48))
      wideW=mobile.matches?baseW:baseW*1.48
      baseH=mobile.matches?clamp(window.innerHeight*.36,195,350):clamp(window.innerHeight*.39,200,455)
      wideH=mobile.matches?baseH:baseH*1.18
      if(isStatic()){
        track.style.removeProperty('--film-height')
        cards.current.forEach(card=>{if(card){card.style.removeProperty('width');card.style.removeProperty('height');card.style.removeProperty('transform')}})
      }else track.style.setProperty('--film-height',wideH+12+'px')
      top=root.getBoundingClientRect().top+window.scrollY
      travel=Math.max(0,root.offsetHeight-sticky.offsetHeight)
      if(!isStatic()&&travel>0)goal=clamp((window.scrollY-top)/travel,0,1)*(N-1)
      pos=goal
      paint()
    }
    const select=(i:number)=>{
      if(performance.now()<suppressUntil)return
      goal=clamp(Math.round(i),0,N-1)
      if(!isStatic()&&travel>0)window.scrollTo({top:top+travel*goal/(N-1),behavior:'auto'})
      schedule()
    }
    choose.current=select
    const down=(e:PointerEvent)=>{if(e.button===0&&!isStatic())drag={x:e.clientX,y:e.clientY,start:goal,id:e.pointerId,horizontal:false}}
    const move=(e:PointerEvent)=>{
      if(!drag||e.pointerId!==drag.id)return
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y
      if(!drag.horizontal&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){drag.horizontal=true;windowEl.setPointerCapture(e.pointerId)}
      if(drag.horizontal){goal=clamp(drag.start-dx/(baseW+gap),0,N-1);schedule()}
    }
    const end=(e:PointerEvent)=>{
      if(!drag||e.pointerId!==drag.id)return
      const was=drag.horizontal;drag=null
      if(was){select(Math.round(goal));suppressUntil=performance.now()+250}else readScroll()
    }
    const observer=new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(document.body)
    window.addEventListener('scroll',readScroll,{passive:true})
    window.addEventListener('resize',measure,{passive:true})
    windowEl.addEventListener('pointerdown',down)
    windowEl.addEventListener('pointermove',move)
    window.addEventListener('pointerup',end)
    windowEl.addEventListener('pointercancel',end)
    measure()
    return ()=>{
      cancelAnimationFrame(raf);observer.disconnect()
      window.removeEventListener('scroll',readScroll);window.removeEventListener('resize',measure)
      windowEl.removeEventListener('pointerdown',down);windowEl.removeEventListener('pointermove',move)
      window.removeEventListener('pointerup',end);windowEl.removeEventListener('pointercancel',end)
    }
  },[reduce])

  return <section ref={section} id="services" className={'zs-film-services'+(reduce?' zs-film-static':'')} aria-labelledby="services-heading">
    <div ref={stage} className="zs-film-stage">
      <div className="zs-film-intro">
        <div><p>Professional Expertise</p><h2 id="services-heading" className="section-display">Skills &amp; Services</h2></div>
        <p className="zs-film-subtitle">Building internet-first brands &amp; digital experiences</p>
      </div>
      <div ref={viewport} className="zs-film-window" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();choose.current(active+(e.key==='ArrowLeft'?-1:1))}}}>
        <div ref={rail} className="zs-film-rail">
          {SERVICES.map((service,i)=><button ref={el=>{cards.current[i]=el}} key={service.title} type="button" className={'zs-film-card'+(active===i?' is-active':'')} aria-pressed={active===i} onClick={()=>choose.current(i)}>
            <span className="zs-film-label"><span>ZYNC 400</span><span>▸ {number(i)}</span></span>
            <span className="zs-film-media"><img src={service.image} alt={service.alt} decoding="async" loading="lazy" draggable={false}/></span>
            <span className="zs-film-caption">{service.title}</span>
          </button>)}
        </div>
      </div>
      <div className="zs-film-description" aria-live="polite"><strong>{SERVICES[active].title}</strong><span>{SERVICES[active].description}</span></div>
      <div className="zs-film-footer">
        <span className="zs-film-hint">Scroll to explore / ← →</span>
        <div className="zs-film-timeline"><span>{number(active)}</span><div className="zs-film-markers"><span ref={progress} className="zs-film-progress"/>{SERVICES.map((s,i)=><button key={s.title} type="button" aria-label={s.title} aria-current={active===i?'true':undefined} onClick={()=>choose.current(i)}/>)}</div><span>05</span></div>
        <div className="zs-film-controls"><button type="button" aria-label="Previous service" disabled={active===0} onClick={()=>choose.current(active-1)}><ArrowLeft size={21}/></button><button type="button" aria-label="Next service" disabled={active===N-1} onClick={()=>choose.current(active+1)}><ArrowRight size={21}/></button></div>
      </div>
    </div>
  </section>
}
