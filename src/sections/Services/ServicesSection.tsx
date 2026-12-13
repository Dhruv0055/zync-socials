import { motion, useReducedMotion } from 'motion/react'
const SKILLS=['Brand Identity Design','Social Media Content Creation','Presentation & Visual Design','Marketing Campaign Support','Creative Strategy Development']
export function ServicesSection(){
  const reduce=useReducedMotion()
  return <section id="services" aria-labelledby="services-heading" className="bg-transparent py-20 md:py-28">
    <div className="mx-auto max-w-[1440px] px-5 md:px-12">
      <motion.header initial={reduce?false:{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.2}} transition={{duration:.7,ease:[.22,1,.36,1]}}>
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-[#2347D9]">Professional Expertise</p>
        <h2 id="services-heading" className="section-display mt-3">Skills &amp; Services</h2>
      </motion.header>
      <div className="mt-12 space-y-6 md:mt-16 md:space-y-10">
        {SKILLS.map((skill,i)=><motion.p key={skill} initial={reduce?false:{opacity:0,x:i%2?35:-35}} whileInView={{opacity:1,x:0}} viewport={{once:false,amount:.15}} transition={{duration:.6,ease:[.22,1,.36,1]}} className={`text-[clamp(1.7rem,4.5vw,4rem)] font-semibold leading-[1.12] tracking-[-.04em] ${i%2?'text-[#2347D9] lg:text-right':'text-[#171717]'}`}>{skill}</motion.p>)}
      </div>
      <p className="mt-16 max-w-2xl text-lg text-[#62636C] md:text-2xl">Building internet-first brands &amp; digital experiences</p>
    </div>
  </section>
}
