import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import { MOODBOARD_ITEMS, type MoodboardItem } from '../../data/archiveMoodboard'
import { FooterSection } from '../../sections/Footer/FooterSection'
import './archiveMoodboard.css'

const filters = [
 ['All Work','All'],
 ['Flavour Trails Brandkit','Flavour Trails'],
 ['JK Shah Brand Kit','JK Shah'],
 ['Profile Feed','Profile Feed'],
 ['Typography','Typography inspiration'],
 ['Images','Images inspiration'],
] as const
type Filter = (typeof filters)[number][0]
const totalFor = (filter: Filter) => filter === 'All Work' ? MOODBOARD_ITEMS.length : MOODBOARD_ITEMS.filter(item=>item.collection===filter).length
const cardStyle = (i:number) => ({
 '--rot':[-3,4,-5,2,6,-2][i%6]+'deg',
 '--enter-delay':(i%3)*75+'ms',
 '--float-time':(5.2+(i%5)*.65)+'s',
 '--float-height':(4+(i%4)*2)+'px',
 '--entry-x':(i%2===0?-24:24)+'px',
} as CSSProperties)

function Moodboard({items,onOpen,paused}:{items:MoodboardItem[];onOpen:(item:MoodboardItem,button:HTMLButtonElement)=>void;paused:boolean}){
 const boardRef=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const board=boardRef.current
  if(!board)return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  if(media.matches)return
  const cards=Array.from(board.querySelectorAll<HTMLElement>('.zs-mood-print'))
  const visible=new Set<HTMLElement>()
  let observer:IntersectionObserver|null=null,raf=0,mouseX=0,mouseY=0,px=0,py=0
  function draw(){
   raf=0
   px+=(mouseX-px)*.13;py+=(mouseY-py)*.13
   if(Math.abs(mouseX-px)<.015)px=mouseX
   if(Math.abs(mouseY-py)<.015)py=mouseY
   for(const b of visible){
    const depth=Number(b.dataset.depth||12)
    b.style.setProperty('--px',(px*depth).toFixed(2)+'px')
    b.style.setProperty('--py',(py*depth*.65).toFixed(2)+'px')
   }
   if(px!==mouseX||py!==mouseY)raf=requestAnimationFrame(draw)
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
  if('IntersectionObserver' in window){
   const navHeight=Math.max(0,Math.round(document.querySelector('.archive-nav')?.getBoundingClientRect().height??76))
   observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
     const b=entry.target as HTMLElement
     if(entry.isIntersecting){
      visible.add(b);b.classList.add('in-view')
      if(entry.intersectionRatio>=.35)b.classList.add('has-entered')
     }else{
      visible.delete(b);b.classList.remove('in-view')
     }
    }
    schedule()
   },{threshold:[0,.35],rootMargin:'-'+navHeight+'px 0px -7% 0px'})
   cards.forEach(b=>observer?.observe(b))
  }else cards.forEach(b=>visible.add(b))
  const move=(e:PointerEvent)=>{
   if(e.pointerType==='touch'||media.matches||paused)return
   mouseX=Math.max(-.5,Math.min(.5,e.clientX/window.innerWidth-.5))
   mouseY=Math.max(-.5,Math.min(.5,e.clientY/window.innerHeight-.5))
   schedule()
  }
  const leave=()=>{mouseX=0;mouseY=0;schedule()}
  board.addEventListener('pointermove',move,{passive:true})
  board.addEventListener('pointerleave',leave)
  return()=>{
   observer?.disconnect();cancelAnimationFrame(raf)
   board.removeEventListener('pointermove',move);board.removeEventListener('pointerleave',leave)
   cards.forEach(b=>{b.style.removeProperty('--px');b.style.removeProperty('--py')})
   visible.clear()
  }
 },[items,paused])
 return <div ref={boardRef} className={'zs-moodboard'+(paused?' is-paused':'')}>
  {items.map((item,i)=><button key={item.id} type="button" className="zs-mood-print" aria-label={'Enlarge '+item.title} style={cardStyle(i)} data-depth={12+(i%4)*8} onClick={e=>onOpen(item,e.currentTarget)}>
   <img src={item.imageUrl} alt={item.altText} loading={i<6?'eager':'lazy'} decoding="async" draggable={false} width={400} onError={e=>{e.currentTarget.classList.add('zs-mood-image-error')}} onLoad={e=>e.currentTarget.classList.remove('zs-mood-image-error')}/>
  </button>)}
 </div>
}

function ArchiveViewer({items,item,onClose,onMove,trigger}:{items:MoodboardItem[];item:MoodboardItem;onClose:()=>void;onMove:(direction:number)=>void;trigger:HTMLButtonElement|null}){
 const dialog=useRef<HTMLDialogElement>(null)
 const close=useRef<HTMLButtonElement>(null)
 const index=items.findIndex(x=>x.id===item.id)
 useEffect(()=>{
  const node=dialog.current
  if(!node)return
  const overflow=document.body.style.overflow
  node.showModal();document.body.style.overflow='hidden';close.current?.focus()
  return()=>{if(node.open)node.close();document.body.style.overflow=overflow;if(trigger?.isConnected)trigger.focus({preventScroll:true})}
 },[trigger])
 return <dialog ref={dialog} className="zs-mood-viewer" aria-label="Archive artwork" onCancel={e=>{e.preventDefault();onClose()}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();onMove(e.key==='ArrowLeft'?-1:1)}}}>
  <div className="zs-mood-view-inner">
   <header className="zs-mood-view-top"><strong>{item.title} / {index+1} of {items.length}</strong><button ref={close} type="button" aria-label="Close artwork" onClick={onClose}><X size={23}/></button></header>
   <div className="zs-mood-view-image"><img src={item.imageUrl} alt={item.altText}/></div>
   <div className="zs-mood-view-bottom"><div><p>{item.attribution}</p><a href={item.sourceUrl} target="_blank" rel="noreferrer">View source on Cosmos <ExternalLink size={13} aria-hidden="true"/></a></div><div className="zs-mood-view-controls"><button type="button" aria-label="Previous artwork" disabled={index===0} onClick={()=>onMove(-1)}><ArrowLeft size={20}/></button><button type="button" aria-label="Next artwork" disabled={index===items.length-1} onClick={()=>onMove(1)}><ArrowRight size={20}/></button></div></div>
  </div>
 </dialog>
}
export function CreativeArchivePage(){
 const [filter,setFilter]=useState<Filter>('All Work')
 const [selected,setSelected]=useState<MoodboardItem|null>(null)
 const [paused,setPaused]=useState(false)
 const trigger=useRef<HTMLButtonElement|null>(null)
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[])
 const items=filter==='All Work'?MOODBOARD_ITEMS:MOODBOARD_ITEMS.filter(item=>item.collection===filter)
 // Stable collection array prevents restarting observers on viewer open/close.
 const filtered=useRef<{filter:Filter;items:MoodboardItem[]}>({filter,items})
 if(filtered.current.filter!==filter)filtered.current={filter,items}
 const activeItems=filtered.current.items
 return <>
  <main id="main-content" className="zs-mood-page">
   <div className="zs-mood-top"><Link to="/work"><ArrowLeft size={14} aria-hidden="true"/> Back to work</Link><a href="https://www.cosmos.so/zyncsocials" target="_blank" rel="noreferrer">View @zyncsocials on Cosmos <ExternalLink size={14} aria-hidden="true"/></a></div>
   <header className="zs-mood-intro"><div><span className="zs-mood-kicker">Zync Socials / Creative Archive</span><h1>Moodboard <em>Archive.</em></h1></div><div><p>A collection of ideas, brand kits and visual inspiration from our Cosmos archive.</p><span className="zs-mood-count">{activeItems.length} visuals</span></div></header>
   <div className="zs-mood-filterbar"><nav className="zs-mood-filters" aria-label="Filter archive collections">{filters.map(([key,label])=><button type="button" key={key} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label} ({totalFor(key)})</button>)}</nav><button type="button" className="zs-mood-pause" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'Resume motion':'Pause motion'}</button></div>
   <p className="zs-mood-credit">Brandkit uploads, public profile elements and separately credited inspiration. Select any image to see its source.</p>
   <span className="sr-only" role="status">{activeItems.length} visuals shown</span>
   <Moodboard items={activeItems} paused={paused} onOpen={(item,button)=>{trigger.current=button;setSelected(item)}}/>
  </main>
  <FooterSection/>
  {selected&&<ArchiveViewer items={activeItems} item={selected} trigger={trigger.current} onClose={()=>setSelected(null)} onMove={d=>setSelected(current=>{if(!current)return null;const index=activeItems.findIndex(x=>x.id===current.id);return activeItems[Math.max(0,Math.min(activeItems.length-1,index+d))]??current})}/>}
 </>
}
