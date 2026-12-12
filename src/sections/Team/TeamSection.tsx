import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS } from '../../data/team'

export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-t border-[#E1E3EB]/80 bg-white/50 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              09 / CREATIVE TEAM
            </span>
            <h2 id="team-heading" className="section-display mt-2 text-[#171717]">
              Meet the minds.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#62636C] md:text-base">
            The people behind the work — combining brand direction, client operations, and visual
            craft in Surat.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-3xl border border-[#E1E3EB] bg-white p-6 transition-shadow hover:shadow-xl md:p-7"
            >
              <div>
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E1E3EB] bg-[#F3F5FF]">
                  {member.portraitUrl ? (
                    <img
                      src={member.portraitUrl}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <>
                      <span
                        style={{ color: member.accentColor }}
                        className="text-5xl font-bold tracking-tighter transition-transform duration-300 group-hover:scale-105 md:text-6xl"
                      >
                        {member.initials}
                      </span>
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#62636C]">
                        Studio portrait pending
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-6 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#171717]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#2347D9]">{member.role}</p>
                  </div>
                  <a
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on Instagram (${member.instagram})`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E1E3EB] px-3 py-1 text-xs font-medium text-[#171717] transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
                  >
                    {member.instagram}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#62636C]">{member.bio}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#E1E3EB] pt-4">
                {member.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#F3F5FF] px-3 py-1 text-xs font-medium text-[#171717]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
