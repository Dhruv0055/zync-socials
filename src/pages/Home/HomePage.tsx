import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArchiveShelf } from '../../sections/Hero/ArchiveShelf'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'
import { CLIENT_LOGOS } from '../../data/clientLogos'
import { TEAM_MEMBERS } from '../../data/team'
import { PACKAGES } from '../../data/packages'
import { CollaborationsSection } from '../../sections/Collaborations/CollaborationsSection'
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection'
import { ContactSection } from '../../sections/Contact/ContactSection'
import { FooterSection } from '../../sections/Footer/FooterSection'

const capabilities=[
 ['Brand identity','Brand strategy, visual identity, packaging and design systems.'],
 ['Social media','Content strategy, creative planning, monthly management and audience engagement.'],
 ['Creative direction','Campaign concepts, editorial direction and visual storytelling.'],
 ['Content production','Shoot coordination, photography, reels and digital campaign artwork.'],
 ['Influencer marketing','Creator partnerships, campaign coordination and influencer management.'],
 ['Design & motion','Graphic design, presentations, illustration, animation and video editing.'],
]
function Logo({logo}:{logo:typeof CLIENT_LOGOS[number]}){
 const [fallback,setFallback]=useState(0)
 return <div>{fallback>=2?<span>{logo.name}</span>:<img loading="lazy" decoding="async" alt={logo.name} src={fallback===0?logo.src:'/assets/client-logos/'+logo.slug+(logo.slug==='aigiri'?'.png':'.webp')} onError={()=>setFallback(v=>v+1)}/>}</div>
}
export function HomePage(){
 const location=useLocation()
 const [selectedPackage,setSelectedPackage]=useState<string|null>(null)
 useEffect(()=>{
  if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el){const timer=window.setTimeout(()=>el.scrollIntoView({block:'start'}),60);return()=>window.clearTimeout(timer)}}
  else window.scrollTo({top:0})
 },[location.hash])
 return <main id="main-content">
  <ArchiveShelf/>
  <section id="services" className="archive-section">
    <p className="archive-label">01 / What we do</p><h2>Ideas into<br/>real work.</h2>
    <p className="archive-intro">We build internet-first brands through creative direction, strategy and content that connects.</p>
    {capabilities.map(([title,desc],i)=><div className="archive-editorial-row" key={title}><p className="archive-label">0{i+1}</p><h3>{title}</h3><p>{desc}</p></div>)}
  </section>
  <section id="client-work" className="archive-section">
    <p className="archive-label">02 / Brand experience</p><h2>Good company.</h2>
    <p className="archive-intro">Selected brands from Hasti’s professional portfolio, including client work and individual projects.</p>
    <div className="archive-logo-grid">{CLIENT_LOGOS.map(logo=><Logo key={logo.slug} logo={logo}/>)}</div>
  </section>
  <section id="work-index" className="archive-section">
    <p className="archive-label">03 / Project index</p><h2>Selected work.</h2>
    <div className="archive-project-list">{CANVA_CASE_STUDIES.map(p=><Link key={p.slug} to={'/portfolio/'+p.slug}><span className="archive-label">{p.number}</span><div><h3>{p.name}</h3><p className="mt-2 text-sm text-[#6D6A63]">{p.category}</p></div><img src={p.coverImage} loading="lazy" alt=""/><span className="text-xl text-[#1F3FB0]">↗</span></Link>)}</div>
    <Link to="/archive" className="archive-outline mt-8">Explore the creative archive ↗</Link>
  </section>
  <CollaborationsSection/>
  <TestimonialsSection/>
  <section id="team" className="archive-section">
    <span id="studio"/><p className="archive-label">04 / The studio</p><h2>People behind<br/>the work.</h2>
    <div className="archive-people">{TEAM_MEMBERS.map((p,i)=><article key={p.id} id={p.id}><p className="archive-label mb-3">Studio / 0{i+1}</p>{p.portraitUrl?<img src={p.portraitUrl} loading="lazy" alt={p.name}/>:<div className="archive-person-initials" aria-hidden="true">{p.initials}.</div>}<h3>{p.name}</h3><p className="archive-label">{p.role}</p><p className="bio">{p.bio}</p><a href={p.instagramUrl} target="_blank" rel="noreferrer">{p.instagram} ↗</a></article>)}</div>
  </section>
  <section id="packages" className="archive-section">
    <p className="archive-label">05 / Monthly retainers</p><h2>Make it<br/>consistent.</h2><p className="archive-intro">Three levels of ongoing social media support. Pricing is tailored to your brand.</p>
    <div className="archive-plans">{PACKAGES.map((p,i)=><article key={p.id}><div><p className="archive-label">Plan / 0{i+1}</p><h3 className="mt-3">{p.name}</h3><p className="mt-3 font-semibold text-[#1F3FB0]">{p.postsLabel}</p></div><div><p className="mb-4 text-sm leading-relaxed">{p.description}</p><details><summary>View all inclusions</summary><ul>{p.inclusions.map(item=><li key={item}>{item}</li>)}</ul></details></div><button className="archive-outline justify-between" onClick={()=>{setSelectedPackage(p.name+' ('+p.postsLabel+')');document.getElementById('contact')?.scrollIntoView({block:'start',behavior:'smooth'})}}>Request pricing ↗</button></article>)}</div>
  </section>
  <ContactSection preselectedPackage={selectedPackage} onClearPackage={()=>setSelectedPackage(null)}/>
  <FooterSection/>
 </main>
}
