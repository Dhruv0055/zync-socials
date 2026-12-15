import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from 'lucide-react'
import { CANVA_CASE_STUDIES, type CanvaCaseStudy } from '../../data/canvaPortfolio'
import { FooterSection } from '../../sections/Footer/FooterSection'
import './workPage.css'

type Artwork = CanvaCaseStudy['galleryImages'][number]
type ViewerState = { project: CanvaCaseStudy; images: Artwork[]; index: number }
const projects=CANVA_CASE_STUDIES
const imagesFor=(project:CanvaCaseStudy)=>{
 const images=[...project.galleryImages]
 if(!images.some(i=>i.url===project.coverImage))images.unshift({url:project.coverImage,caption:project.name+' — cover artwork'})
 return images.filter((image,index)=>images.findIndex(i=>i.url===image.url)===index)
}
const artworkCount=projects.reduce((sum,p)=>sum+imagesFor(p).length,0)
const number=(n:number)=>String(n).padStart(2,'0')

function FilmReel({project,onOpen}:{project:CanvaCaseStudy;onOpen:(viewer:ViewerState,trigger:HTMLButtonElement)=>void}){
 const images=imagesFor(project)
 const article=useRef<HTMLElement>(null)
 const strip=useRef<HTMLDivElement>(null)
 const drag=useRef<{id:number;x:number;left:number;moved:boolean}|null>(null)
 const suppressClick=useRef(0)
 const reduced=useReducedMotion()
 const [position,setPosition]=useState({index:0,ratio:0,portion:1,atStart:true,atEnd:true})
 const [dragging,setDragging]=useState(false)
 // Start each entrance only when a substantial part of the element is
 // actually visible, excluding the fixed navigation and sticky filter bar.
 // Keep all artwork visible before the trigger and after the animation.
 useEffect(()=>{
  const node=article.current
  if(!node||reduced||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const pending=new Set(Array.from(node.querySelectorAll<HTMLElement>('.zs-film-project-head,.zs-film-reel')))
  let raf=0
  const check=()=>{
   raf=0
   const vh=window.innerHeight
   const navBottom=document.querySelector('.archive-nav')?.getBoundingClientRect().bottom??0
   const filter=document.querySelector('.zs-film-filters')?.getBoundingClientRect()
   const visibleTop=Math.max(0,navBottom,filter&&filter.top<=navBottom+2?filter.bottom:0)
   const available=Math.max(1,vh-visibleTop)
   const triggerLine=visibleTop+available*.68
   for(const target of pending){
    const box=target.getBoundingClientRect()
    const visible=Math.max(0,Math.min(box.bottom,vh)-Math.max(box.top,visibleTop))
    const required=Math.min(box.height*.4,available*.34)
    if(box.height>0&&box.top<=triggerLine&&visible>=required){
     target.classList.add('zs-film-entered')
     pending.delete(target)
    }
   }
   if(!pending.size)stopListening()
  }
  const schedule=()=>{if(!raf&&pending.size)raf=requestAnimationFrame(check)}
  const stopListening=()=>{
   window.removeEventListener('scroll',schedule)
   window.removeEventListener('resize',schedule)
  }
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule,{passive:true})
  schedule()
  return()=>{stopListening();cancelAnimationFrame(raf)}
 },[project.slug,reduced])
 const frameStarts=(node:HTMLDivElement)=>{
  const frames=Array.from(node.querySelectorAll<HTMLElement>('.zs-film-frame'))
  const first=frames[0]?.getBoundingClientRect().left??0
  return frames.map(frame=>frame.getBoundingClientRect().left-first)
 }
 const refresh=()=>{
  const node=strip.current
  if(!node)return
  const max=Math.max(0,node.scrollWidth-node.clientWidth),x=Math.max(0,node.scrollLeft)
  const starts=frameStarts(node)
  let index=0
  starts.forEach((start,i)=>{if(start<=x+8)index=i})
  setPosition({index,ratio:max>0?Math.min(1,x/max):0,portion:max>0?Math.max(.15,node.clientWidth/node.scrollWidth):1,atStart:x<=2,atEnd:x>=max-2})
 }
 useEffect(()=>{
  const node=strip.current
  if(!node)return
  const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(refresh):null
  resize?.observe(node)
  const frame=requestAnimationFrame(refresh)
  window.addEventListener('resize',refresh)
  return()=>{cancelAnimationFrame(frame);resize?.disconnect();window.removeEventListener('resize',refresh)}
 },[project.slug])
 const step=(direction:number)=>{
  const node=strip.current
  if(!node)return
  const x=node.scrollLeft,starts=frameStarts(node)
  const target=direction>0?(starts.find(start=>start>x+8)??node.scrollWidth):([...starts].reverse().find(start=>start<x-8)??0)
  node.scrollTo({left:target,behavior:reduced?'auto':'smooth'})
 }
 const pointerDown=(e:ReactPointerEvent<HTMLDivElement>)=>{
  if(e.pointerType!=='mouse'||e.button!==0)return
  suppressClick.current=0
  drag.current={id:e.pointerId,x:e.clientX,left:e.currentTarget.scrollLeft,moved:false}
 }
 const pointerMove=(e:ReactPointerEvent<HTMLDivElement>)=>{
  const d=drag.current
  if(!d||d.id!==e.pointerId)return
  if(e.buttons===0){drag.current=null;setDragging(false);return}
  const dx=e.clientX-d.x
  if(!d.moved&&Math.abs(dx)>7){d.moved=true;setDragging(true);e.currentTarget.setPointerCapture(e.pointerId)}
  if(d.moved){e.currentTarget.scrollLeft=d.left-dx;e.preventDefault()}
 }
 const pointerEnd=(e:ReactPointerEvent<HTMLDivElement>)=>{
  const d=drag.current
  if(!d||d.id!==e.pointerId)return
  if(d.moved)suppressClick.current=performance.now()+350
  drag.current=null
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)
  setDragging(false)
 }
 return <article ref={article} className="zs-film-project" id={'work-'+project.slug} data-tone={Number(project.number)%2===0?'paper':'blue'}>
  <header className="zs-film-project-head">
   <div><p className="zs-film-kicker">{project.number} / {project.category}</p><h2><Link to={'/portfolio/'+project.slug}>{project.name}</Link></h2><p className="zs-film-services">{project.deliverables.slice(0,3).join(' · ')}</p></div>
   <Link className="zs-film-case" to={'/portfolio/'+project.slug} aria-label={'View '+project.name+' case study'}><span>View case study</span><i><ArrowUpRight size={19} aria-hidden="true"/></i></Link>
  </header>
  <div className="zs-film-reel">
   <div ref={strip} className={'zs-film-strip'+(dragging?' is-dragging':'')} tabIndex={0} role="region" aria-label={project.name+' campaign artwork. Scroll horizontally to browse.'} onScroll={refresh}
    onKeyDown={e=>{if(e.target===e.currentTarget&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}
    onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}
    onPointerLeave={()=>{if(!drag.current?.moved)drag.current=null}}
    onClickCapture={e=>{if(performance.now()<suppressClick.current){e.preventDefault();e.stopPropagation()}}}>
    {images.map((image,index)=><figure key={image.url} className="zs-film-frame">
     <div className="zs-film-frame-meta"><span>ZYNC / {project.number}</span><span>FRAME {number(index+1)}</span></div>
     <button className="zs-film-art" type="button" aria-label={'Enlarge '+project.name+' — '+image.caption} onClick={e=>onOpen({project,images,index},e.currentTarget)}>
      <img src={image.url} alt={project.name+' — '+image.caption} loading={project.number==='01'?'eager':'lazy'} decoding="async" draggable={false}/><span className="zs-film-expand" aria-hidden="true"><ArrowUpRight size={18}/></span>
     </button>
     <figcaption>{image.caption}</figcaption>
    </figure>)}
   </div>
  </div>
  <div className="zs-film-controls">
   <div className="zs-film-status"><span className="zs-film-position">{number(position.index+1)} / {number(images.length)}</span><span className="zs-film-track" aria-hidden="true"><i style={{width:position.portion*100+'%',transform:'translateX('+(position.ratio*(1-position.portion)/position.portion*100)+'%)'}}/></span></div>
   <div className="zs-film-buttons"><button type="button" onClick={()=>step(-1)} disabled={position.atStart} aria-label={'Previous '+project.name+' artwork'}><ArrowLeft size={19}/></button><button type="button" onClick={()=>step(1)} disabled={position.atEnd} aria-label={'Next '+project.name+' artwork'}><ArrowRight size={19}/></button></div>
  </div>
 </article>
}

function ArtworkViewer({viewer,onClose,onMove,trigger}:{viewer:ViewerState;onClose:()=>void;onMove:(direction:number)=>void;trigger:HTMLButtonElement|null}){
 const dialog=useRef<HTMLDialogElement>(null)
 const closeButton=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  const node=dialog.current
  if(!node)return
  const previousOverflow=document.body.style.overflow
  node.showModal()
  document.body.style.overflow='hidden'
  closeButton.current?.focus()
  return()=>{
   if(node.open)node.close()
   document.body.style.overflow=previousOverflow
   if(trigger?.isConnected)trigger.focus({preventScroll:true})
  }
 },[trigger])
 const image=viewer.images[viewer.index]
 return <dialog ref={dialog} className="zs-film-lightbox" aria-label="Full-size campaign artwork"
  onCancel={e=>{e.preventDefault();onClose()}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();onMove(e.key==='ArrowLeft'?-1:1)}}}>
  <div className="zs-film-light-inner">
   <header className="zs-film-light-head"><strong>{viewer.project.name} / {number(viewer.index+1)} of {number(viewer.images.length)}</strong><button ref={closeButton} type="button" onClick={onClose} aria-label="Close gallery"><X size={23}/></button></header>
   <div className="zs-film-light-photo"><img src={image.url} alt={viewer.project.name+' — '+image.caption}/></div>
   <div className="zs-film-light-bottom"><div><p>{image.caption}</p><Link to={'/portfolio/'+viewer.project.slug} onClick={onClose}>View case study ↗</Link></div><div className="zs-film-buttons"><button type="button" disabled={viewer.index===0} onClick={()=>onMove(-1)} aria-label="Previous image"><ArrowLeft size={20}/></button><button type="button" disabled={viewer.index===viewer.images.length-1} onClick={()=>onMove(1)} aria-label="Next image"><ArrowRight size={20}/></button></div></div>
  </div>
 </dialog>
}

export function WorkPage(){
 const [selected,setSelected]=useState('all')
 const [viewer,setViewer]=useState<ViewerState|null>(null)
 const trigger=useRef<HTMLButtonElement|null>(null)
 const reduced=useReducedMotion()
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[])
 const filtered=selected==='all'?projects:projects.filter(p=>p.slug===selected)
 return <>
  <main id="main-content" className="zs-work-page zs-film-page">
   <header className="zs-film-intro">
    <div><p className="zs-film-kicker">Zync Socials / Portfolio</p><motion.h1 initial={reduced?false:{opacity:.7,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85,ease:[.2,.8,.2,1]}}>Work in <em>motion.</em></motion.h1></div>
    <div><p className="zs-film-description">Explore the campaigns, brand identities and creative stories behind our work.</p><span className="zs-film-count">{projects.length} projects / {artworkCount} original visuals</span></div>
   </header>
   <section className="zs-film-content" id="work-gallery" aria-label="Portfolio projects">
    <nav className="zs-film-filters" aria-label="Filter by brand">
     <button type="button" aria-pressed={selected==='all'} onClick={()=>setSelected('all')}>All projects</button>
     {projects.map(p=><button key={p.slug} type="button" aria-pressed={selected===p.slug} onClick={()=>setSelected(p.slug)}>{p.name}</button>)}
    </nav>
    <p className="sr-only" role="status">{filtered.length} projects shown</p>
    <div className="zs-film-board">
     {filtered.map(project=><FilmReel key={project.slug} project={project} onOpen={(next,button)=>{trigger.current=button;setViewer(next)}}/>)}
    </div>
    <div className="zs-film-end"><h2>More to explore.</h2><Link to="/archive">Creative archive ↗</Link></div>
   </section>
  </main>
  <FooterSection/>
  {viewer&&<ArtworkViewer viewer={viewer} trigger={trigger.current} onClose={()=>setViewer(null)} onMove={direction=>setViewer(current=>current?{...current,index:Math.max(0,Math.min(current.images.length-1,current.index+direction))}:null)}/>}
 </>
}
