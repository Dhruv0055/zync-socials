import { ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS } from '../../data/team'

export function TeamSection() {
  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-20 bg-white py-16 md:py-24">
      <span id="studio" className="block scroll-mt-24"/>
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2347D9]">The people behind the work</p>
        <h2 id="team-heading" className="section-display mt-3">Meet the studio.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map(member => (
            <article key={member.id} id={member.id} className="min-w-0 border border-[#E1E3EB] bg-white">
              <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#F3F5FF]">
                {member.portraitUrl ? <img src={member.portraitUrl} alt={member.name} loading="lazy" decoding="async" className="h-full w-full object-contain"/> : <div aria-hidden="true" className="text-[clamp(4rem,10vw,8rem)] font-bold tracking-[-.08em] text-[#2347D9]">{member.initials}.</div>}
              </div>
              <div className="p-5 lg:p-7">
                <h3 className="text-2xl font-bold tracking-tight">{member.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#2347D9]">{member.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#62636C]">{member.bio}</p>
                <a href={member.instagramUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 break-all text-sm font-medium underline underline-offset-4">{member.instagram}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true"/></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
