import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS } from '../../data/team'
import './peopleBehindWork.css'

export function PeopleBehindWork(){
 const [selected,setSelected]=useState(0)
 const person=TEAM_MEMBERS[selected]
 const step=(direction:number)=>setSelected(i=>(i+direction+TEAM_MEMBERS.length)%TEAM_MEMBERS.length)
 return <section id="team" className="archive-section zs-people" aria-labelledby="zs-people-heading">
  <span id="studio"/>
  <header className="zs-people-heading">
   <div><p className="archive-label">04 / The studio</p><h2 id="zs-people-heading">People behind<br/><em>the work.</em></h2></div>
   <p>Meet the creative minds and the people who make it happen.</p>
  </header>
  <div className="zs-people-stage">
   <div className="zs-people-portraits" role="group" aria-label="Choose a team member">
    {TEAM_MEMBERS.map((p,i)=><button key={p.id} id={p.id} type="button" className={'zs-people-portrait'+(selected===i?' is-selected':'')} aria-pressed={selected===i} aria-label={'Meet '+p.name} onClick={()=>setSelected(i)}>
     <span className="zs-people-number">0{i+1}</span>
     {p.portraitUrl?<img src={p.portraitUrl} alt={p.name} loading="lazy" decoding="async"/>:<span className="zs-people-initials" aria-hidden="true">{p.initials}.</span>}
     <span className="zs-people-name">{p.name}<ArrowUpRight size={16} aria-hidden="true"/></span>
    </button>)}
   </div>
   <article className="zs-people-profile" aria-label="Selected team member">
    <div className="zs-people-profile-top"><span className="archive-label">Meet the studio</span><span className="archive-label">0{selected+1} / 0{TEAM_MEMBERS.length}</span></div>
    <div key={person.id} className="zs-people-profile-copy" aria-live="polite">
     <h3>{person.name}</h3><p className="zs-people-role">{person.role}</p>
     <p className="zs-people-bio">{person.bio}</p>
     <a href={person.instagramUrl} target="_blank" rel="noreferrer">{person.instagram} <ArrowUpRight size={14} aria-hidden="true"/></a>
    </div>
    <div className="zs-people-controls"><button type="button" onClick={()=>step(-1)} aria-label="Previous team member"><ArrowLeft size={20}/></button><button type="button" onClick={()=>step(1)} aria-label="Next team member"><ArrowRight size={20}/></button></div>
   </article>
  </div>
 </section>
}
