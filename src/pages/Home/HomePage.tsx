import { useEffect, useId, useState } from 'react'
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

function MeshTransition(){
 const id=useId()
 return <div className="zs-mesh-transition" aria-hidden="true">
  <svg className="zs-mesh-wave" viewBox="0 0 1440 150" preserveAspectRatio="none" focusable="false">
   <defs>
    <linearGradient id={id+'-back'} x1="0%" y1="15%" x2="100%" y2="70%">
     <stop offset="0%" stopColor="#ece8e0" stopOpacity="0"/>
     <stop offset="38%" stopColor="#b4c2ec" stopOpacity=".35"/>
     <stop offset="78%" stopColor="#6c83d4" stopOpacity=".68"/>
     <stop offset="100%" stopColor="#1f3fb0" stopOpacity=".42"/>
    </linearGradient>
    <linearGradient id={id+'-front'} x1="0%" y1="80%" x2="100%" y2="10%">
     <stop offset="0%" stopColor="#ece8e0" stopOpacity="0"/>
     <stop offset="30%" stopColor="#d4d9ed" stopOpacity=".24"/>
     <stop offset="68%" stopColor="#7790e0" stopOpacity=".72"/>
     <stop offset="88%" stopColor="#1f3fb0" stopOpacity=".9"/>
     <stop offset="100%" stopColor="#4965c3" stopOpacity=".7"/>
    </linearGradient>
   </defs>
   <path d="M-100 122 C210 126 370 154 650 83 S1175 -7 1540 37 L1540 138 C1230 102 1030 122 785 142 S260 151 -100 150 Z" fill={'url(#'+id+'-back)'}/>
   <path d="M-100 140 C250 174 530 110 790 58 S1240 35 1540 90 L1540 154 C1230 105 1080 79 825 108 S300 179 -100 150 Z" fill={'url(#'+id+'-front)'}/>
  </svg>
 </div>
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
