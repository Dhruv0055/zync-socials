import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'
import './editorialProjectIndex.css'

const featured = [
  { slug:'jk-shah-classes', title:'JK Shah Classes', type:'Marketing campaign', image:'/assets/canva/jkshah-mothers-day.jpg' },
  { slug:'the-artisans-table', title:'The Artisans Table', type:'Social media content', image:'/assets/canva/artisans-sharing.jpg' },
  { slug:'nuno-clothing', title:'Nuno Clothing', type:'Fashion & visual design', image:'/assets/canva/nuno-saree.png' },
  { slug:'zync-socials', title:'Zync Socials', type:'Brand identity', image:'/assets/canva/zync-mockup-icecream.png' },
  { slug:'hazelwolf', title:'Hazelwolf', type:'Creative direction', image:'/assets/canva/hazelwolf-patience.png' },
  { slug:'solevo', title:'Solevo', type:'Product & visual identity', image:'/assets/canva/solevo-bag-collections.png' },
] as const

export function EditorialProjectIndex(){
  const [active,setActive]=useState(0)
  const [visible,setVisible]=useState(false)
  const root=useRef<HTMLElement>(null)
  const project=featured[active]
  const caseStudy=CANVA_CASE_STUDIES.find(p=>p.slug===project.slug)
  useEffect(()=>{
    const node=root.current
    if(!node || !('IntersectionObserver' in window)){setVisible(true);return}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect()}
    },{threshold:0.12})
    observer.observe(node)
    return()=>observer.disconnect()
  },[])
  return <section ref={root} id="work-index" className={'zs-editorial-index'+(visible?' is-visible':'')} aria-labelledby="zs-editorial-title">
    <div className="zs-editorial-inner">
      <header className="zs-editorial-header">
        <div><p className="archive-label">Selected work —</p><h2 id="zs-editorial-title">Projects<br/><span>that move.</span></h2></div>
        <p>A closer look at the campaigns, brands and stories we've brought to life.</p>
      </header>
      <div className="zs-editorial-body">
        <div className="zs-editorial-list" role="group" aria-label="Select a project">
          {featured.map((p,i)=><button key={p.slug} type="button" aria-pressed={active===i} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i)}} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}>
            <span className="zs-editorial-name">{p.title}</span><span className="zs-editorial-type">{p.type}</span>
          </button>)}
        </div>
        <div className="zs-editorial-visual">
          <div className="zs-editorial-stack" aria-hidden="true">
            {featured.map((p,i)=>{
              const d=(i-active+featured.length)%featured.length
              const slot=d>featured.length/2?d-featured.length:d
              return <div key={p.slug} className="zs-editorial-print" data-slot={slot}>
                <img src={p.image} alt="" loading="lazy" decoding="async" draggable={false}/>
              </div>
            })}
          </div>
          <div className="zs-editorial-project-meta">
            <div aria-live="polite"><strong>{project.title}</strong><span>{caseStudy?.category ?? project.type}</span></div>
            <Link to={'/portfolio/'+project.slug} aria-label={'Open '+project.title+' project'}>Open project <ArrowUpRight size={17} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>
      <Link to="/archive" className="zs-editorial-archive">Explore the creative archive <ArrowUpRight size={18} aria-hidden="true"/></Link>
    </div>
  </section>
}
