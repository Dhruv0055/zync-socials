import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links=[{label:'Work',to:'/work'},{label:'Studio',to:'/#team'},{label:'Services',to:'/#services'},{label:'Archive',to:'/archive'}]
export function Navbar(){
 const [open,setOpen]=useState(false)
 const location=useLocation()
 useEffect(()=>setOpen(false),[location.pathname,location.hash])
 useEffect(()=>{if(!open)return;const fn=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[open])
 return <header className="archive-nav">
  <nav aria-label="Primary navigation">
    <Link to="/" className="archive-wordmark" onClick={()=>{setOpen(false);if(location.pathname==='/')window.scrollTo({top:0})}}><strong>ZYNC SOCIALS.</strong><i/><span>CREATIVE STUDIO</span></Link>
    <div className="archive-nav-links">{links.map(l=><Link key={l.to} to={l.to} aria-current={l.to==='/work'&&(location.pathname==='/work'||location.pathname.startsWith('/portfolio/'))?'page':location.pathname+location.hash===l.to?'page':undefined}>{l.label}</Link>)}<Link to="/contact" className="archive-nav-contact">Start a project ↗</Link></div>
    <button type="button" aria-expanded={open} aria-controls="archive-menu" aria-label={open?'Close menu':'Open menu'} className="archive-menu-button" onClick={()=>setOpen(v=>!v)}>{open?'✕':'☰'}</button>
  </nav>
  {open&&<div id="archive-menu" className="archive-mobile-menu">{links.map(l=><Link key={l.to} to={l.to} aria-current={l.to==='/work'&&(location.pathname==='/work'||location.pathname.startsWith('/portfolio/'))?'page':location.pathname+location.hash===l.to?'page':undefined} onClick={()=>setOpen(false)}>{l.label} ↗</Link>)}<Link to="/contact" onClick={()=>setOpen(false)}>Start a project ↗</Link></div>}
 </header>
}
