import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArchiveShelf } from '../../sections/Hero/ArchiveShelf'
import { ServicesSection } from '../../sections/Services/ServicesSection'
import { EditorialProjectIndex } from '../../sections/SelectedPortfolio/EditorialProjectIndex'
import { GoodCompany } from '../../sections/BrandExperience/GoodCompany'
import { PeopleBehindWork } from '../../sections/Team/PeopleBehindWork'
import { CreativePasses } from '../../sections/Packages/CreativePasses'
import { CollaborationsSection } from '../../sections/Collaborations/CollaborationsSection'
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection'
import { ContactSection } from '../../sections/Contact/ContactSection'
import { FooterSection } from '../../sections/Footer/FooterSection'

export function HomePage(){
 const location=useLocation()
 const [selectedPackage,setSelectedPackage]=useState<string|null>(null)
 useEffect(()=>{
  if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el){const timer=window.setTimeout(()=>el.scrollIntoView({block:'start'}),60);return()=>window.clearTimeout(timer)}}
  else window.scrollTo({top:0})
 },[location.hash])
 return <main id="main-content">
  <ArchiveShelf/>
  <ServicesSection/>
  <EditorialProjectIndex/>
  <GoodCompany/>
  <CollaborationsSection/>
  <TestimonialsSection/>
  <PeopleBehindWork/>
  <CreativePasses onRequestPricing={p=>{setSelectedPackage(p.name+' ('+p.postsLabel+')');document.getElementById('contact')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}/>
  <ContactSection preselectedPackage={selectedPackage} onClearPackage={()=>setSelectedPackage(null)}/>
  <FooterSection/>
 </main>
}
