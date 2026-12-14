import { useEffect, useRef } from 'react'
import { TESTIMONIALS } from '../../data/testimonials'
import './clientLetters.css'

const portraits: Record<string,string> = {
 'gagan-khandelia':'/assets/testimonials/gagan-khandelia.webp',
 'karan-trivedi':'/assets/testimonials/karan-trivedi.webp',
}
const originalRoles: Record<string,string> = {
 'gagan-khandelia':'Branch head, JK Shah Surat',
 'karan-trivedi':'HAZELWOLF',
}

export function TestimonialsSection(){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
  const section=root.current
  if(!section||!('IntersectionObserver' in window))return
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  const cards=Array.from(section.querySelectorAll<HTMLElement>('.zs-cl-letter-set'))
  let observer:IntersectionObserver|undefined
  const setup=()=>{
   observer?.disconnect()
   if(reduced.matches){
    section.classList.remove('is-motion')
    cards.forEach(c=>c.classList.add('revealed'))
    return
   }
   section.classList.add('is-motion')
   observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
     if(entry.isIntersecting){
      entry.target.classList.add('revealed')
      observer?.unobserve(entry.target)
     }
    })
   },{threshold:.08})
   cards.forEach(c=>{if(!c.classList.contains('revealed'))observer?.observe(c)})
  }
  setup()
  reduced.addEventListener('change',setup)
  return()=>{observer?.disconnect();reduced.removeEventListener('change',setup);section.classList.remove('is-motion')}
 },[])
 return <section ref={root} id="testimonials" className="zs-client-letters" aria-labelledby="testimonials-heading">
  <div className="zs-cl-intro">
   <div><span className="zs-cl-label">Testimonials</span><h2 id="testimonials-heading">Good work<br/><em>speaks.</em></h2></div>
   <p className="zs-cl-intro-side">Two client perspectives, presented in their original words.</p>
  </div>
  <div className="zs-cl-letters">
   {TESTIMONIALS.map((item,i)=>{
    const role=originalRoles[item.id]??item.role
    const parts=item.quote.split(/ (?=Talking about results -)/)
    const index=String(i+1).padStart(2,'0')
    return <article className="zs-cl-letter-set" key={item.id} aria-labelledby={'testimonial-'+item.id}>
     <div className="zs-cl-panel-index"><span>Client letter</span><span>{index} / {String(TESTIMONIALS.length).padStart(2,'0')}</span></div>
     <div className="zs-cl-letter-grid">
      <figure className="zs-cl-identity">
       <div className="zs-cl-photo-frame"><div className="zs-cl-portrait"><img src={portraits[item.id]} alt={item.author} loading="lazy" decoding="async"/></div></div>
       <figcaption><h2 id={'testimonial-'+item.id}>{item.author}</h2><p>{role}</p></figcaption>
      </figure>
      <div className="zs-cl-paper-wrap">
       <div className="zs-cl-paper-back" aria-hidden="true"/>
       <blockquote className="zs-cl-paper">
        <div className="zs-cl-paper-top"><span>In their own words</span><span aria-hidden="true">{index}</span></div>
        <span className="zs-cl-quote-mark" aria-hidden="true">“</span>
        <div className="zs-cl-quote-copy">{parts.map((part,j)=><p key={j}>{j===0?'“':''}{part}{j===parts.length-1?'”':''}</p>)}</div>
        <footer className="zs-cl-paper-end"><span>{item.author}</span><span>{role}</span></footer>
       </blockquote>
      </div>
     </div>
    </article>
   })}
  </div>
 </section>
}
