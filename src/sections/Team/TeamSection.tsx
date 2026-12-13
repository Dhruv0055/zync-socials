import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS } from '../../data/team'
const introductions=['hello there','say hi to','and this is']
export function TeamSection(){
  const reduce=useReducedMotion()
  return <section id="team" aria-label="Meet the Zync Socials team" className="bg-transparent scroll-mt-20">
    <span id="studio" className="block scroll-mt-24"/>
    {TEAM_MEMBERS.map((member,i)=><article key={member.id} id={member.id} className="mx-auto grid min-h-[85svh] w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-20 md:px-12 lg:grid-cols-12 lg:gap-16 lg:py-28">
      <motion.div initial={reduce?false:{opacity:0,y:55}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.12}} transition={{duration:.75,ease:[.22,1,.36,1]}} className={`lg:col-span-6 ${i===1?'lg:order-2':''}`}>
        <p className="text-[clamp(2rem,5vw,4.5rem)] font-medium leading-tight tracking-[-.05em] text-[#2347D9]">{introductions[i]}</p>
        {member.portraitUrl ? <img src={member.portraitUrl} alt={member.name} loading="lazy" className="mt-6 block max-h-[58svh] w-full object-contain object-left"/> : <p aria-hidden="true" className="mt-8 text-[clamp(6rem,18vw,15rem)] font-bold leading-none tracking-[-.1em] text-[#2347D9]">{member.initials}.</p>}
      </motion.div>
      <motion.div initial={reduce?false:{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.12}} transition={{duration:.75,delay:.08,ease:[.22,1,.36,1]}} className={`lg:col-span-6 ${i===1?'lg:order-1':''}`}>
        <h2 className="text-[clamp(2.6rem,5.6vw,5rem)] font-bold leading-[.98] tracking-[-.055em] text-[#171717]">{member.name}</h2>
        <p className="mt-4 text-lg font-medium text-[#2347D9]">{member.role}</p>
        <a href={member.instagramUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">{member.instagram}<ArrowUpRight className="h-4 w-4"/></a>
        <div className="mt-7 space-y-4 text-base leading-relaxed text-[#62636C] md:text-lg">{member.bio.split('\n\n').map((p,j)=><p key={j}>{p}</p>)}</div>
      </motion.div>
    </article>)}
  </section>
}
