import { Link } from 'react-router-dom'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'

gsap.registerPlugin(ScrollTrigger)

export function SelectedPortfolioSection() {
  const sectionRef=useRef<HTMLElement>(null)
  const reducedMotion=useReducedMotion()
  useLayoutEffect(()=>{
    const section=sectionRef.current
    if(!section || reducedMotion)return
    const ctx=gsap.context(()=>{
      // Continue the scroll choreography directly after the cinematic exit.
      gsap.fromTo('[data-index-intro]',{y:85,opacity:0.15,scale:0.96},{
        y:0,opacity:1,scale:1,ease:'none',
        scrollTrigger:{trigger:section,start:'top 98%',end:'top 18%',scrub:0.38}
      })
      section.querySelectorAll<HTMLElement>('[data-index-card]').forEach((card,i)=>{
        gsap.fromTo(card,{y:70+(i%2)*36,opacity:0.18,scale:0.94},{
          y:0,opacity:1,scale:1,ease:'none',
          scrollTrigger:{trigger:card,start:'top 99%',end:'top 42%',scrub:0.34}
        })
      })
    },section)
    return()=>ctx.revert()
  },[reducedMotion])
  return (
    <section
      id="selected-portfolio"
      ref={sectionRef}
      data-motion-entry="scroll-linked"
      aria-labelledby="selected-portfolio-heading"
      className="relative bg-[#FAF9F8]/55 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div data-index-intro className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              SELECTED WORK
            </span>
            <h2 id="selected-portfolio-heading" className="section-display mt-2 text-[#171717]">
              Explore every project.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#62636C] md:text-base">
            Choose a project to see the original brief, brand personality and complete campaign artwork.
          </p>
        </div>

        {/* Mixed Editorial Exhibition Layout (Landscape & Portrait) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {CANVA_CASE_STUDIES.map((study, idx) => {
            const isWide = idx === 0 || idx === 3 || idx === 5
            const secondaryImg = study.galleryImages[1]?.url ?? study.gridImage

            return (
              <article
                key={study.id}
                data-index-card
                className={`group relative overflow-hidden rounded-3xl border border-[#E1E3EB] bg-white transition-shadow hover:shadow-xl ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <Link
                  to={`/portfolio/${study.slug}`}
                  className="flex h-full flex-col justify-between"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#F3F5FF] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/4]'
                    }`}
                  >
                    <img
                      src={study.coverImage}
                      alt={`${study.name} — ${study.category}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 "
                    />
                    {/* Secondary creative subtle reveal on hover */}
                    <img
                      src={secondaryImg}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-95"
                    />
 
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#2347D9] uppercase">
                        {study.category}
                      </p>
                      <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#171717] md:text-3xl">
                        {study.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#62636C]">{study.objective}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E1E3EB] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {study.personality.slice(0, 3).map((trait) => (
                          <span
                            key={trait}
                            className="rounded-full bg-[#F3F5FF] px-2.5 py-0.5 text-[11px] font-medium text-[#171717]"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F5FF] text-[#2347D9] transition-colors group-hover:bg-[#2347D9] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
