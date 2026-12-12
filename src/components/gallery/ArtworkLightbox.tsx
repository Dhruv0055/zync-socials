import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { ArchiveArtworkItem } from '../../data/cosmosArchive'

export type LightboxArtworkItem = ArchiveArtworkItem & { accentColor?: string }

interface ArtworkLightboxProps {
  items: LightboxArtworkItem[]
  selectedItem: LightboxArtworkItem | null
  onClose: () => void
  onSelect: (item: LightboxArtworkItem) => void
}

export function ArtworkLightbox({
  items,
  selectedItem,
  onClose,
  onSelect,
}: ArtworkLightboxProps) {
  const [zoomed, setZoomed] = useState(false)

  const currentIndex = selectedItem
    ? items.findIndex((item) => item.id === selectedItem.id)
    : -1

  useEffect(() => {
    setZoomed(false)
  }, [selectedItem?.id])

  useEffect(() => {
    if (!selectedItem) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && currentIndex >= 0) {
        const next = items[(currentIndex + 1) % items.length]
        if (next) onSelect(next)
      }
      if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        const prev = items[(currentIndex - 1 + items.length) % items.length]
        if (prev) onSelect(prev)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedItem, currentIndex, items, onClose, onSelect])

  const goPrev = () => {
    if (currentIndex < 0) return
    onSelect(items[(currentIndex - 1 + items.length) % items.length])
  }

  const goNext = () => {
    if (currentIndex < 0) return
    onSelect(items[(currentIndex + 1) % items.length])
  }

  return (
    <AnimatePresence>
      {selectedItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E1E3EB] bg-white shadow-2xl md:flex-row"
          >
            {/* Top-right controls */}
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E1E3EB] bg-white/90 text-[#171717] transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close artwork viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E1E3EB] bg-white/90 text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F3F5FF] p-6 md:p-10">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.altText}
                className={`max-h-[68vh] w-auto rounded-2xl object-contain shadow-lg transition-transform duration-300 ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              />

              {/* Prev/Next */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous artwork"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E1E3EB] bg-white/90 text-[#171717] shadow-sm transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next artwork"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E1E3EB] bg-white/90 text-[#171717] shadow-sm transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Details sidebar */}
            <div className="flex w-full flex-col justify-between border-t border-[#E1E3EB] p-6 md:w-80 md:border-l md:border-t-0 md:p-8">
              <div>
                <span className="inline-block rounded-full bg-[#F3F5FF] px-3 py-1 text-xs font-semibold text-[#2347D9]">
                  {selectedItem.collection}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-[#171717]">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#62636C]">
                  {selectedItem.client} · {selectedItem.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#62636C]">
                  {selectedItem.altText}. Verified original Zync Socials archive asset.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E1E3EB] pt-4 text-xs text-[#62636C]">
                <span>
                  {currentIndex + 1} / {items.length}
                </span>
                <a
                  href={selectedItem.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2347D9] hover:underline"
                >
                  Cosmos Source
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
