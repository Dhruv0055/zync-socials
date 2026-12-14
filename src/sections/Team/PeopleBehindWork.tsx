import { useEffect, useRef } from 'react'
import { TEAM_MEMBERS } from '../../data/team'
import './studioStory.css'

const chapters = [
 { id:'hasti-rupareliya', label:'The vision', line:'Every idea starts', emphasis:'with a vision.' },
 { id:'mridul-khandelia', label:'The connection', line:'Good ideas need', emphasis:'good execution.' },
] as const
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const ease=(x:number)=>x*x*(3-2*x)

export function PeopleBehindWork(){
 const root=useRef<HTMLElement>(null)
 const openingRef=useRef<HTMLDivElement>(null)
 const closingRef=useRef<HTMLDivElement>(null)
 const chapterRefs=useRef<(HTMLElement|null)[]>([])
 useEffect(()=>{
  const section=root.current
  const opening=openingRef.current
  const closing=closingRef.current
  if(!section||!opening||!closing)return
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame=0
  const draw=()=>{
   frame=0
   if(reduced.matches)return
   const h=window.innerHeight
   const desktop=window.innerWidth>=900&&h>=730
   const nav=desktop?76:0
   const bounds=section.getBoundingClientRect()
   if(bounds.bottom<0||bounds.top>h)return
   const start=clamp((nav-opening.getBoundingClientRect().top)/Math.max(1,opening.offsetHeight))
   opening.style.setProperty('--title-y',(-start*70)+'px')
   opening.style.setProperty('--title-alpha',String(1-start*.5))
   opening.style.setProperty('--parallax',(start*130)+'px')
   opening.style.setProperty('--orb-scale',String(1+start*.15))
   chapterRefs.current.forEach((c,i)=>{
    if(!c)return
    const r=c.getBoundingClientRect()
    const p=ease(clamp((h*.92-r.top)/(h*.83)))
    const through=clamp((nav-r.top)/Math.max(1,r.height-h+nav))
    const sign=i===0?-1:1
    const drift=desktop?through:clamp((h-r.top)/(h+r.height))
    c.style.setProperty('--shift',((1-p)*sign*(desktop?105:34))+'px')
    c.style.setProperty('--rise',((1-p)*55)+'px')
    c.style.setProperty('--tilt',(sign*(3+(1-p)*11))+'deg')
    c.style.setProperty('--mask',((1-p)*32)+'%')
    c.style.setProperty('--photo-scale',String(1.07+drift*.07))
    c.style.setProperty('--image-y',((drift-.5)*22)+'px')
    c.style.setProperty('--copy-y',((1-p)*42)+'px')
    c.style.setProperty('--copy-opacity',String(.35+.65*p))
    c.style.setProperty('--number-y',((drift-.5)*65)+'px')
   })
   const end=ease(clamp((h-closing.getBoundingClientRect().top)/(h*.7)))
   closing.style.setProperty('--end-y',((1-end)*30)+'px')
  }
  const schedule=()=>{if(!frame&&!reduced.matches)frame=window.requestAnimationFrame(draw)}
  const setup=()=>{section.classList.toggle('zs-story-scrub',!reduced.matches);schedule()}
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule,{passive:true})
  reduced.addEventListener('change',setup)
  setup()
  return()=>{window.cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',setup);section.classList.remove('zs-story-scrub')}
 },[])
 return <section ref={root} id="team" className="zs-studio-story" aria-labelledby="zs-people-heading">
  <span id="studio"/>
  <div ref={openingRef} className="zs-story-opening">
   <span className="zs-story-orb" aria-hidden="true"/>
   <p className="zs-story-eyebrow">04 / The studio</p>
   <h2 id="zs-people-heading">People behind<br/><em>the work.</em></h2>
   <p>Meet the creative minds and the people who make it happen.</p>
  </div>
  {chapters.map((chapter,i)=>{
   const person=TEAM_MEMBERS.find(p=>p.id===chapter.id)
   if(!person)return null
   const index=String(i+1).padStart(2,'0')
   return <article ref={el=>{chapterRefs.current[i]=el}} className={'zs-story-chapter zs-story-chapter-'+(i+1)} id={person.id} key={person.id} aria-labelledby={'zs-story-name-'+i}>
    <div className="zs-story-chapter-inner">
     <div className="zs-story-visual">
      <span className="zs-story-chapter-index" aria-hidden="true">{index}</span>
      <div className="zs-story-picture">
       <div className="zs-story-picture-inner">{person.portraitUrl?<img src={person.portraitUrl} alt={person.name} decoding="async" loading="lazy"/>:<span className="zs-story-initials">{person.initials}.</span>}</div>
       <span className="zs-story-picture-label">THE STUDIO / {index}</span>
      </div>
      <span className="zs-story-visual-note">{person.role}</span>
     </div>
     <div className="zs-story-story-copy">
      <p className="zs-story-eyebrow">Chapter {index} / {chapter.label}</p>
      <h3>{chapter.line}<br/><em>{chapter.emphasis}</em></h3>
      <div className="zs-story-identity"><h4 id={'zs-story-name-'+i}>{person.name}</h4><p className="zs-story-role">{person.role}</p></div>
      <p className="zs-story-bio">{person.bio}</p>
      <a href={person.instagramUrl} target="_blank" rel="noopener noreferrer">{person.instagram} ↗</a>
     </div>
    </div>
   </article>
  })}
  <div ref={closingRef} className="zs-story-closing">
   <p className="zs-story-eyebrow">The studio / Together</p>
   <h3>Two perspectives.<br/><em>One creative team.</em></h3>
   <a href="#contact">Start a project ↗</a>
  </div>
 </section>
}
