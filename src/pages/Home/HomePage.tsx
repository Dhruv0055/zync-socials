import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArchiveShelf } from '../../sections/Hero/ArchiveShelf'
import { ServicesSection } from '../../sections/Services/ServicesSection'
import { EditorialProjectIndex } from '../../sections/SelectedPortfolio/EditorialProjectIndex'
import { GoodCompany } from '../../sections/BrandExperience/GoodCompany'
import { PeopleBehindWork } from '../../sections/Team/PeopleBehindWork'
import { PACKAGES } from '../../data/packages'
import { CollaborationsSection } from '../../sections/Collaborations/CollaborationsSection'
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection'
import { ContactSection } from '../../sections/Contact/ContactSection'
import { FooterSection } from '../../sections/Footer/FooterSection'
import './gradientMesh.css'

function MeshTransition(){return <div className="zs-mesh-transition" aria-hidden="true"><span className="zs-mesh-glow"/></div>}

export function HomePage(){
 const location=useLocation()
 const [selectedPackage,setSelectedPackage]=useState<string|null>(null)
 useEffect(()=>{
  if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el){const timer=window.setTimeout(()=>el.scrollIntoView({block:'start'}),60);return()=>window.clearTimeout(timer)}}
  else window.scrollTo({top:0})
 },[location.hash])
 return <main id="main-content">
  <ArchiveShelf/>
  <MeshTransition/>
  <ServicesSection/>
  <MeshTransition/>
  <EditorialProjectIndex/>
  <MeshTransition/>
  <GoodCompany/>
  <MeshTransition/>
  <CollaborationsSection/>
  <MeshTransition/>
  <TestimonialsSection/>
  <MeshTransition/>
  <PeopleBehindWork/>
  <MeshTransition/>
  <section id="packages" className="archive-section">
    <p className="archive-label">05 / Monthly retainers</p><h2>Make it<br/>consistent.</h2><p className="archive-intro">Three levels of ongoing social media support. Pricing is tailored to your brand.</p>
    <div className="archive-plans">{PACKAGES.map((p,i)=><article key={p.id}><div><p className="archive-label">Plan / 0{i+1}</p><h3 className="mt-3">{p.name}</h3><p className="mt-3 font-semibold text-[#1F3FB0]">{p.postsLabel}</p></div><div><p className="mb-4 text-sm leading-relaxed">{p.description}</p><details><summary>View all inclusions</summary><ul>{p.inclusions.map(item=><li key={item}>{item}</li>)}</ul></details></div><button className="archive-outline justify-between" onClick={()=>{setSelectedPackage(p.name+' ('+p.postsLabel+')');document.getElementById('contact')?.scrollIntoView({block:'start',behavior:'smooth'})}}>Request pricing ↗</button></article>)}</div>
  </section>
  <MeshTransition/>
  <ContactSection preselectedPackage={selectedPackage} onClearPackage={()=>setSelectedPackage(null)}/>
  <MeshTransition/>
  <FooterSection/>
 </main>
}
