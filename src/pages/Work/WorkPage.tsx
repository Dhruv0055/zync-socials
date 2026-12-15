import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'
import { FooterSection } from '../../sections/Footer/FooterSection'
import './workPage.css'

const projects=CANVA_CASE_STUDIES
const artworkCount=projects.reduce((count,project)=>count+new Set([project.coverImage,...project.galleryImages.map(image=>image.url)]).size,0)

export function WorkPage(){
 const [selected,setSelected]=useState('all')
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[])
 const filtered=selected==='all'?projects:projects.filter(project=>project.slug===selected)
 return <>
  <main id="main-content" className="zs-work-page">
   <header className="zs-work-heading">
    <p className="zs-work-kicker">Zync Socials / Portfolio</p>
    <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.65}}>Good work.<br/><em>Made to move.</em></motion.h1>
    <div className="zs-work-intro"><p>Explore our brand identities, social media campaigns, creative direction and original portfolio artwork.</p><a href="#work-gallery" aria-label="Explore the portfolio gallery"><ArrowDown size={20} aria-hidden="true"/></a></div>
   </header>
   <section className="zs-work-content" id="work-gallery" aria-label="Portfolio projects">
    <div className="zs-work-filter"><p className="zs-work-kicker">{projects.length} projects / {artworkCount} portfolio visuals</p><div role="group" aria-label="Filter projects" className="zs-work-tabs">
     <button type="button" aria-pressed={selected==='all'} onClick={()=>setSelected('all')}>All work</button>
     {projects.map(project=><button key={project.slug} type="button" aria-pressed={selected===project.slug} onClick={()=>setSelected(project.slug)}>{project.name}</button>)}
    </div></div>
    <p className="sr-only" role="status">{filtered.length} projects shown</p>
    <div className="zs-work-projects">
     {filtered.map(project=>{
      const images=[...project.galleryImages]
      if(!images.some(image=>image.url===project.coverImage))images.unshift({url:project.coverImage,caption:project.name+' — cover artwork'})
      const unique=images.filter((image,index)=>images.findIndex(i=>i.url===image.url)===index)
      return <article className="zs-work-project" key={project.slug} id={'work-'+project.slug}>
       <div className="zs-work-project-head">
        <div><p className="zs-work-kicker">{project.number} / {project.category}</p><h2><Link to={'/portfolio/'+project.slug}>{project.name}</Link></h2><p className="zs-work-relationship">{project.relationship}</p></div>
        <Link className="zs-work-open" to={'/portfolio/'+project.slug} aria-label={'View '+project.name+' case study'}>View case study <ArrowUpRight size={17} aria-hidden="true"/></Link>
       </div>
       <div className="zs-work-artwork">
        {unique.map((image,i)=><motion.figure key={image.url} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:Math.min(i,.4)*.1}}>
         <Link to={'/portfolio/'+project.slug} className="zs-work-print" aria-label={'View '+project.name+' — '+image.caption}><img src={image.url} alt={project.name+' — '+image.caption} loading="lazy" decoding="async"/><span className="zs-work-arrow" aria-hidden="true"><ArrowUpRight size={18}/></span></Link><figcaption>{image.caption}</figcaption>
        </motion.figure>)}
       </div>
      </article>
     })}
    </div>
    <div className="zs-work-more"><div><p className="zs-work-kicker">Explore further</p><h2>More from <em>the archive.</em></h2></div><Link to="/archive" className="zs-work-open">Creative archive <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
   </section>
  </main>
  <FooterSection/>
 </>
}
