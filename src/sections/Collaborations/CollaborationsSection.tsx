import { useMemo } from 'react'
import {
  CREATOR_COLLABORATIONS,
  DIRECT_CLIENT_NAMES,
  type BrandCollaboration,
} from '../../data/collaborations'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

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
      className="border-t border-[#E1E3EB]/80 bg-white/55 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              05 / BRAND COLLABORATIONS
            </span>
            <h2 id="collaborations-heading" className="section-display mt-2 text-[#171717]">
              Culture moves with us.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#62636C] md:text-base">
              Brand collaborations across fashion, beauty, food, technology and entertainment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#62636C]">
            <span className="rounded-full bg-[#F3F5FF] px-3.5 py-1.5 font-semibold text-[#2347D9]">
              43 Creator Collaborations
            </span>
            <span className="rounded-full border border-[#E1E3EB] px-3.5 py-1.5 font-medium text-[#171717]">
              + Direct Agency Clients
            </span>
          </div>
        </div>

        {/* Direct Agency Clients Callout */}
        <div className="mt-8 rounded-2xl border border-[#E1E3EB] bg-[#F3F5FF] p-5">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#2347D9] uppercase">
            Direct Agency &amp; Creative Direction Clients
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DIRECT_CLIENT_NAMES.map((client) => (
              <span
                key={client}
                className="rounded-full border border-[#E1E3EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717]"
              >
                {client}
              </span>
            ))}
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
                className="flex min-h-[76px] flex-col items-center justify-center rounded-2xl border border-[#E1E3EB] bg-white px-4 py-3 text-center"
              >
                <span className="text-sm font-bold text-[#171717]">{brand.name}</span>
                <span className="mt-0.5 text-[10px] font-medium text-[#62636C]">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>
        ) : (
          /* InfiniteSliderVertical: 5 cols desktop, 3 cols tablet, 2 cols mobile */
          <div
            className="relative mt-10 h-[420px] overflow-hidden rounded-3xl border border-[#E1E3EB] bg-[#F3F5FF]/40 px-3 md:h-[480px] md:px-5"
            aria-label="Creator brand collaborations slider"
          >
            {/* Top & Bottom subtle gradient masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-white to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-white to-transparent" />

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
                        <div key={dup} className="flex flex-col gap-3 pb-3 md:gap-4 md:pb-4">
                          {colItems.map((brand) => (
                            <div
                              key={`${dup}-${brand.name}`}
                              className="flex min-h-[82px] flex-col items-center justify-center rounded-2xl border border-[#E1E3EB] bg-white px-4 py-4 text-center shadow-xs transition-colors hover:border-[#2347D9]"
                            >
                              <span className="text-sm font-bold tracking-tight text-[#171717]">
                                {brand.name}
                              </span>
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
