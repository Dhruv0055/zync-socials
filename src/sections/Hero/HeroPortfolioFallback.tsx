import { HERO_CANVA_CARDS, type HeroArtworkItem } from '../../data/canvaPortfolio'

interface HeroPortfolioFallbackProps {
  progress: number
  onSelectCard: (item: HeroArtworkItem) => void
}

export function HeroPortfolioFallback({ progress, onSelectCard }: HeroPortfolioFallbackProps) {
  const angles = [16, 10, 5, 0, -5, -10, -16]
  const yOffsets = [28, 14, 4, 0, 4, 14, 28]

  return (
    <div
      data-testid="webgl-fallback"
      className="flex h-full w-full items-center justify-center px-4"
    >
      <div className="flex items-center justify-center gap-2 md:gap-4">
        {HERO_CANVA_CARDS.map((card, i) => {
          const rot = angles[i] * (1 - progress)
          const translateY = yOffsets[i] * (1 - progress)
          const overlap = -18 * (1 - progress)
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCard(card)}
              style={{
                transform: `translateY(${translateY}px) rotate(${rot}deg)`,
                marginLeft: i === 0 ? 0 : `${overlap}px`,
                zIndex: 10 - Math.abs(i - 3),
              }}
              className="group relative h-44 w-28 overflow-hidden rounded-2xl border border-[#E1E3EB] bg-white shadow-md transition-shadow hover:shadow-xl sm:h-56 sm:w-36 md:h-72 md:w-44"
            >
              <img
                src={card.imageUrl}
                alt={card.altText}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
