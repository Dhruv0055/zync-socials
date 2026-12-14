import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import './testimonials.css'

const stories = [
  { client: 'JK Shah Classes', slug: 'jk-shah-classes', logo: '/assets/client-logos/jk-shah-classes.webp', excerpt: 'She helped make our brand more attractive and presentable across social media platforms, which significantly boosted our reach and engagement.' },
  { client: 'Hazelwolf', slug: 'hazelwolf', logo: '/assets/client-logos/hazelwolf.webp', excerpt: 'The shoot co-ordination of Agency is very helpful. The grid ideation which has been planned is as per the brand vibe. Content ideas given for the Posts/reel are very thoughtful' },
] as const

// Real campaign artwork from Zync's portfolio, not portraits of the reviewers.
const frames = [
  { story: 1, src: '/assets/canva/hazelwolf-wolf-reserve.png', label: 'The Wolf Reserve — editorial campaign' },
  { story: 0, src: '/assets/canva/jkshah-mothers-day.jpg', label: 'JK Shah — Mother’s Day campaign' },
  { story: 1, src: '/assets/canva/hazelwolf-patience.png', label: 'Hazelwolf — Crafted With Patience' },
  { story: 0, src: '/assets/canva/jkshah-gta.png', label: 'JK Shah — student campaign' },
  { story: 1, src: '/assets/canva/hazelwolf-grid.png', label: 'Hazelwolf — social campaign grid' },
  { story: 0, src: '/assets/canva/jkshah-newyear.png', label: 'JK Shah — New Year creative' },
] as const

export function TestimonialsSection() {
  const [selected, setSelected] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const frame = frames[selected]
  const story = stories[frame.story]
  const item = TESTIMONIALS[frame.story]
  const choose = (i: number) => { setSelected(i); setExpanded(false) }
  const next = (d: number) => choose(frame.story === 0 ? (d > 0 ? 2 : 0) : 1)
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="zs-voices">
      <div className="zs-voices-inner">
        <header className="zs-voices-heading">
          <div><p className="zs-voices-label"><span/> Client stories / 02</p>
            <h2 id="testimonials-heading">Good work.<br/><em>Better together.</em></h2>
          </div>
          <p>Real words from the people we create with. Original campaign work, lasting relationships, and results that matter.</p>
        </header>
        <div className="zs-voices-stage">
          <div className="zs-voices-mosaic" aria-label="Select a campaign to read its client's story">
            {frames.map((f, i) => <button key={f.src} type="button" aria-label={f.label + ' — read ' + stories[f.story].client + ' testimonial'} aria-pressed={selected === i} onClick={() => choose(i)} className={'zs-voices-frame' + (selected === i ? ' is-active' : '')}>
              <img src={f.src} alt={f.label} loading="lazy" decoding="async"/>
              <span className="zs-voices-frame-index">0{i+1}</span>
              <span className="zs-voices-frame-caption">{stories[f.story].client}<ArrowUpRight size={14} aria-hidden="true"/></span>
            </button>)}
          </div>
          <article className="zs-voices-quote" aria-label={story.client + ' testimonial'}>
            <div className="zs-voices-quote-top"><span className="zs-voices-label">In their words</span><span className="zs-voices-count">0{frame.story+1} / 02</span></div>
            <div key={item.id} className="zs-voices-text" aria-live="polite">
              <span className="zs-voices-mark" aria-hidden="true">“</span>
              <blockquote><p>{expanded ? item.quote : story.excerpt}{expanded ? '' : '…'}”</p></blockquote>
              <button type="button" className="zs-voices-read" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>{expanded ? 'Show less' : 'Read full testimonial'}</button>
              {item.highlightStat && <div className="zs-voices-result"><strong>{item.highlightStat.value}</strong><div>{item.highlightStat.label}<small>{item.highlightStat.attribution}</small></div></div>}
              <div className="zs-voices-person"><div className="zs-voices-logo"><img src={story.logo} alt={story.client} loading="lazy"/></div><div><strong>{item.author}</strong><span>{item.role}</span></div></div>
            </div>
            <div className="zs-voices-actions">
              <Link to={'/portfolio/'+story.slug}>View campaign <ArrowUpRight size={15} aria-hidden="true"/></Link>
              <div><button type="button" onClick={() => next(-1)} aria-label="Previous testimonial"><ArrowLeft size={19}/></button><button type="button" onClick={() => next(1)} aria-label="Next testimonial"><ArrowRight size={19}/></button></div>
            </div>
          </article>
        </div>
        <div className="zs-voices-foot"><span>Original Zync Socials campaign artwork</span><div>{stories.map((s,i)=><button key={s.slug} type="button" aria-pressed={frame.story===i} onClick={()=>choose(i===0?1:2)}>{s.client}</button>)}</div></div>
      </div>
    </section>
  )
}
