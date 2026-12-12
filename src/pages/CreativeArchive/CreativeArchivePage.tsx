import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ArrowLeft, Expand, ExternalLink } from 'lucide-react'
import {
  COSMOS_ARCHIVE_ITEMS,
  COSMOS_COLLECTIONS,
  type ArchiveArtworkItem,
  type ArchiveCollectionFilter,
} from '../../data/cosmosArchive'
import { ArtworkLightbox } from '../../components/gallery/ArtworkLightbox'
import { FooterSection } from '../../sections/Footer/FooterSection'

gsap.registerPlugin(Flip)

export function CreativeArchivePage() {
  const [activeFilter, setActiveFilter] = useState<ArchiveCollectionFilter>('All Work')
  const [selectedItem, setSelectedItem] = useState<ArchiveArtworkItem | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Work') return COSMOS_ARCHIVE_ITEMS
    return COSMOS_ARCHIVE_ITEMS.filter((item) => item.collection === activeFilter)
  }, [activeFilter])

  const handleFilterChange = (nextFilter: ArchiveCollectionFilter) => {
    if (gridRef.current) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('[data-flip-id]'))
    }
    setActiveFilter(nextFilter)
  }

  useEffect(() => {
    if (!flipStateRef.current) return
    Flip.from(flipStateRef.current, {
      duration: 0.48,
      ease: 'power2.out',
      stagger: 0.02,
      absolute: false,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35 }),
    })
    flipStateRef.current = null
  }, [filteredItems])

  return (
    <div className="min-h-screen bg-white pt-24">
      <main id="main-content" className="mx-auto max-w-[1440px] px-5 pb-20 md:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E3EB] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Agency Homepage
          </Link>

          <a
            href="https://www.cosmos.so/zyncsocials"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2347D9] hover:underline"
          >
            View @zyncsocials on Cosmos
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-6 border-b border-[#E1E3EB] pb-10 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              CREATIVE ARCHIVE / COSMOS
            </span>
            <h1 className="hero-display mt-2 text-[#171717]">The Creative Archive.</h1>
            <p className="mt-3 max-w-xl text-base text-[#62636C]">
              Explore the visual world of Zync Socials — verified original brandkits and campaign
              studies curated from our Cosmos archive.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Cosmos archive by collection"
            className="flex flex-wrap gap-2"
          >
            {COSMOS_COLLECTIONS.map((collection) => {
              const active = activeFilter === collection
              return (
                <button
                  key={collection}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleFilterChange(collection)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors md:text-sm ${
                    active
                      ? 'bg-[#2347D9] text-white'
                      : 'border border-[#E1E3EB] bg-white text-[#171717] hover:border-[#2347D9] hover:text-[#2347D9]'
                  }`}
                >
                  {collection}
                </button>
              )
            })}
          </div>
        </div>

        {/* Editorial Masonry Grid with GSAP Flip transitions */}
        <div ref={gridRef} className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              data-flip-id={item.id}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#E1E3EB] bg-[#F3F5FF] text-left transition-shadow hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 bg-white p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#171717]">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-[#62636C]">{item.attribution}</p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F5FF] text-[#2347D9] transition-colors group-hover:bg-[#2347D9] group-hover:text-white">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </main>

      <FooterSection />

      <ArtworkLightbox
        items={COSMOS_ARCHIVE_ITEMS.map((item) => ({
          ...item,
          accentColor: '#2347D9',
        }))}
        selectedItem={
          selectedItem
            ? {
                ...selectedItem,
                accentColor: '#2347D9',
              }
            : null
        }
        onClose={() => setSelectedItem(null)}
        onSelect={(item) => {
          const found = COSMOS_ARCHIVE_ITEMS.find((a) => a.id === item.id) ?? null
          setSelectedItem(found)
        }}
      />
    </div>
  )
}
