import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
gsap.registerPlugin(ScrollTrigger)

const SKILLS=[
  ['Brand Identity','Design'],
  ['Social Media','Content Creation'],
  ['Presentation &','Visual Design'],
  ['Marketing','Campaign Support'],
  ['Creative Strategy','Development'],
] as const

export function ServicesSection(){
  const reduce=useReducedMotion()
  const section=useRef<HTMLElement>(null)
  const lines=useRef<(HTMLParagraphElement|null)[]>([])
  const rail=useRef<HTMLSpanElement>(null)
  const end=useRef<HTMLParagraphElement>(null)
  useLayoutEffect(()=>{
    const root=section.current
    if(!root||reduce)return
    const state={progress:0}
    const render=()=>{
      const phase=state.progress*(SKILLS.length-1)
      lines.current.forEach((el,i)=>{
        if(!el)return
        const d=i-phase, a=Math.abs(d)
        // Continuous upward flow; two neighboring titles occupy separate vertical lanes.
        const alpha=Math.max(0,1-Math.max(0,a-.16)/.77)
        const scale=1-.17*Math.min(1,a)
        el.style.transform=`translate3d(0,${d*37}svh,0) scale(${scale})`
        el.style.opacity=String(alpha)
        el.style.visibility=alpha>.002?'visible':'hidden'
      })
      if(rail.current)rail.current.style.transform=`scaleX(${state.progress})`
      if(end.current)end.current.style.opacity=String(.5+.5*state.progress)
    }
    const ctx=gsap.context(()=>{
      render()
      gsap.to(state,{progress:1,ease:'none',onUpdate:render,
        scrollTrigger:{trigger:root,start:'top top',end:'bottom bottom',scrub:.42,
          onRefresh: self=>{state.progress=self.progress;render()}}})
    },root)
    return()=>{ctx.revert();lines.current.forEach(el=>{if(el){el.style.transform='';el.style.opacity='';el.style.visibility=''}});if(rail.current)rail.current.style.transform='';if(end.current)end.current.style.opacity=''}
  },[reduce])
  return <section ref={section} id="services" data-service-motion={reduce?'static':'cinematic'} aria-labelledby="services-heading" className={reduce?'relative py-20':'relative h-[380svh]'}>
    <div className={reduce?'mx-auto max-w-[1440px] px-5 md:px-12':'skills-stage sticky top-0 mx-auto flex h-[100svh] max-w-[1440px] flex-col justify-between px-5 md:px-12'}>
      <header className={reduce?'':'skills-heading relative z-10'}>
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-[#2347D9]">Professional Expertise</p>
        <h2 id="services-heading" className="section-display mt-3">Skills &amp; Services</h2>
      </header>
      <div className={reduce?'my-12 space-y-8':'skills-flow relative flex-1'}>
        {SKILLS.map((skill,i)=><p key={skill[0]} ref={el=>{lines.current[i]=el}} className={`${reduce?'text-[clamp(1.7rem,4.5vw,4rem)]':'skills-line'} font-semibold tracking-[-.055em] ${i%2?'text-[#2347D9]':'text-[#171717]'}`}>
          <span className="block">{skill[0]}</span><span className="block">{skill[1]}</span>
        </p>)}
      </div>
      <div className={reduce?'':'skills-footer relative z-10'}>
        <p ref={end} className="max-w-2xl text-base text-[#62636C] md:text-xl">Building internet-first brands &amp; digital experiences</p>
        {!reduce&&<div aria-hidden="true" className="mt-4 h-px w-full bg-[#E1E3EB]"><span ref={rail} className="block h-full w-full origin-left bg-[#2347D9]" style={{transform:'scaleX(0)'}}/></div>}
      </div>
    </div>
  </section>
}
