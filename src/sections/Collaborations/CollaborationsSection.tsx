import { useMemo, useState } from 'react'
import {
  CREATOR_COLLABORATIONS,
  type BrandCollaboration,
} from '../../data/collaborations'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const officialLogos: Record<string,string> = {"Fanta":"/assets/official-logos/fanta.jpg","Lenskart":"/assets/official-logos/lenskart.svg","Maybelline":"/assets/official-logos/maybelline.svg","Birds of Paradyes":"/assets/official-logos/birds-of-paradyes.png","GIVA":"/assets/official-logos/giva.png","Himalaya":"/assets/official-logos/himalaya.png","Dot & Key":"/assets/official-logos/dot-and-key.svg","Sanfe":"/assets/official-logos/sanfe.png","Spykar":"/assets/official-logos/spykar.png","Loveearth":"/assets/official-logos/loveearth.png","Azah":"/assets/official-logos/azah.png","SUGAR":"/assets/official-logos/sugar.png","WOW Skin Care":"/assets/official-logos/wow-skin-care.webp","Be Bodywise":"/assets/official-logos/be-bodywise.png"}
function BrandMark({name}:{name:string}) {
 const [failed,setFailed]=useState(false)
 return officialLogos[name]&&!failed?<img src={officialLogos[name]} alt={name} className="creator-brand-logo" decoding="async" onError={()=>setFailed(true)}/>:<span>{name}</span>
}
function distributeIntoColumns(items: BrandCollaboration[], numCols: number) {
  const cols: BrandCollaboration[][] = Array.from({ length: numCols }, () => [])
  items.forEach((item, idx) => {
    cols[idx % numCols].push(item)
  })
  return cols
}

export function CollaborationsSection() {
  const reducedMotion = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isTablet = useMediaQuery('(min-width: 640px)')

  const numCols = isDesktop ? 5 : isTablet ? 3 : 2
  const columns = useMemo(
    () => distributeIntoColumns(CREATOR_COLLABORATIONS, numCols),
    [numCols],
  )

  return (
    <section
      id="collaborations"
      aria-labelledby="collaborations-heading"
      className="bg-transparent py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              Collaborations
            </span>
            <h2 id="collaborations-heading" className="section-display mt-2 text-[#171717]">
              Collaborations
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#62636C] md:text-base">
              A creator-led marketing & social media agency. Explore the campaign links included in the original portfolio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#62636C]">
            <span className="font-semibold text-[#2347D9]">
              43 Creator Collaborations
            </span>

          </div>
        </div>

        {/* Accessible Static Fallback for Reduced Motion */}
        {reducedMotion ? (
          <div
            data-testid="collaborations-static-grid"
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {CREATOR_COLLABORATIONS.map((brand) => (
              <div
                key={brand.name}
                className="flex min-h-[76px] flex-col items-center justify-center px-2 py-3 text-center"
              >
                {brand.portfolioUrl?<a href={brand.portfolioUrl} target="_blank" rel="noreferrer" className="text-lg font-bold text-[#171717] underline underline-offset-4 hover:text-[#2347D9]"><BrandMark name={brand.name}/></a>:<span className="text-lg font-bold text-[#171717]"><BrandMark name={brand.name}/></span>}
                <span className="mt-0.5 text-[10px] font-medium text-[#62636C]">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>
        ) : (
          /* InfiniteSliderVertical: 5 cols desktop, 3 cols tablet, 2 cols mobile */
          <div
            className="relative mt-10 h-[420px] overflow-hidden px-3 md:h-[480px] md:px-5"
            aria-label="Creator brand collaborations slider"
          >

            <div
              className="grid h-full gap-3 md:gap-4"
              style={{
                gridTemplateColumns: `repeat(${numCols}, minmax(0, 1fr))`,
              }}
            >
              {columns.map((colItems, colIdx) => {
                const isUp = colIdx % 2 === 0
                const duration = 28 + (colIdx % 3) * 6

                return (
                  <div
                    key={`col-${colIdx}`}
                    className="marquee-column relative h-full overflow-hidden"
                    tabIndex={0}
                    aria-label={`Brand collaborations column ${colIdx + 1}`}
                  >
                    <div
                      className={isUp ? 'animate-marquee-up' : 'animate-marquee-down'}
                      style={{ ['--marquee-duration' as string]: `${duration}s` }}
                    >
                      {[0, 1].map((dup) => (
                        <div key={dup} aria-hidden={dup!==0} className="flex flex-col gap-3 pb-3 md:gap-4 md:pb-4">
                          {colItems.map((brand) => (
                            <div
                              key={`${dup}-${brand.name}`}
                              className="flex min-h-[82px] flex-col items-center justify-center px-2 py-4 text-center transition-colors hover:text-[#2347D9]"
                            >
                              {brand.portfolioUrl?<a href={brand.portfolioUrl} target="_blank" rel="noreferrer" className="text-lg font-bold tracking-tight text-[#171717] underline underline-offset-4 hover:text-[#2347D9]" tabIndex={dup===0?0:-1}><BrandMark name={brand.name}/></a>:<span className="text-lg font-bold tracking-tight text-[#171717]"><BrandMark name={brand.name}/></span>}
                              <span className="mt-1 text-[10px] font-medium text-[#62636C]">
                                {brand.category}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
