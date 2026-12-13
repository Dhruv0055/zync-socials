import { motion, useReducedMotion } from 'motion/react'
import { TESTIMONIALS } from '../../data/testimonials'
const artwork=['/assets/canva/jkshah-mothers-day.jpg','/assets/canva/hazelwolf-wolf-reserve.png']
export function TestimonialsSection(){
 const reduce=useReducedMotion()
 return <section id="testimonials" aria-labelledby="testimonials-heading" className="py-20 md:py-28">
 <div className="mx-auto max-w-[1440px] px-5 md:px-12">
 <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2347D9]">Testimonials</p>
 <h2 id="testimonials-heading" className="section-display mt-3">Good work speaks.</h2>
 {TESTIMONIALS.map((item,i)=><motion.article key={item.id} initial={reduce?false:{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.12}} transition={{duration:.8,ease:[.22,1,.36,1]}} className="testimonial-editorial grid items-center gap-8 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
 <figure className={`lg:col-span-4 ${i%2?'lg:order-2':''}`}><img src={artwork[i]} alt={item.role+' campaign artwork'} loading="lazy" className="mx-auto max-h-[54svh] w-full object-contain"/><figcaption className="mt-3 text-xs text-[#62636C]">Selected campaign artwork</figcaption></figure>
 <blockquote className={`lg:col-span-8 ${i%2?'lg:order-1':''}`}>
 {item.highlightStat&&<div className="mb-7"><div className="text-[clamp(3.5rem,8vw,7rem)] font-bold leading-none tracking-[-.06em] text-[#2347D9]">{item.highlightStat.value}</div><p className="mt-2 font-medium">{item.highlightStat.label}</p><p className="text-xs text-[#62636C]">{item.highlightStat.attribution}</p></div>}
 <p className="text-[clamp(1rem,1.5vw,1.35rem)] leading-relaxed">“{item.quote}”</p>
 <footer className="mt-7"><p className="font-bold">{item.author}</p><p className="text-sm text-[#2347D9]">{item.role}</p></footer></blockquote></motion.article>)}
 </div></section>
}
