export interface CardPose {
  x: number
  y: number
  z: number
  width: number
  height: number
  rotZ: number
  rotY: number
  rotX: number
}

/**
 * Shared mutable animation state read by R3F's useFrame loop at 60fps
 * without triggering React re-renders on every scroll tick.
 */
export const scrollAnimationState = {
  /** 0 = Hero Fan (State A), 1 = Selected Portfolio (State D) */
  heroToPortfolioProgress: 0,
  /** 0 -> 1 over the ~1.8s opening sequence */
  introProgress: 0,
  /** Normalized pointer coordinates (-1 to 1) */
  pointerX: 0,
  pointerY: 0,
  /** Currently hovered card index (-1 if none) */
  hoveredIndex: -1,
  /** Currently active/focused hero card index for carousel dots */
  activeCardIndex: 3,
}

const HERO_STAGE_WIDTH = 1344
export const PX_TO_WORLD = 10.4 / HERO_STAGE_WIDTH

/**
 * Exact Figma Hero card reference poses (1344px stage)
 */
const FIGMA_HERO_CARDS = [
  { px: 40, py: 61, w: 184, h: 236, rotDeg: 16, z: -0.28 },
  { px: 204, py: 36, w: 196, h: 252, rotDeg: 10, z: -0.18 },
  { px: 382, py: 14, w: 210, h: 270, rotDeg: 5, z: -0.09 },
  { px: 558, py: 0, w: 228, h: 296, rotDeg: 0, z: 0.08 },
  { px: 754, py: 14, w: 210, h: 270, rotDeg: -5, z: -0.09 },
  { px: 936, py: 36, w: 196, h: 252, rotDeg: -10, z: -0.18 },
  { px: 1108, py: 61, w: 184, h: 236, rotDeg: -16, z: -0.28 },
] as const

/**
 * Selected Portfolio State D poses (~182px width, ~194px spacing, alternating 344-386px height)
 */
const PORTFOLIO_CARDS = [
  { col: 0, h: 344, yOffset: 16 },
  { col: 1, h: 378, yOffset: -12 },
  { col: 2, h: 348, yOffset: 18 },
  { col: 3, h: 386, yOffset: -14 },
  { col: 4, h: 352, yOffset: 16 },
  { col: 5, h: 376, yOffset: -10 },
  { col: 6, h: 344, yOffset: 18 },
] as const

export function getHeroCardPose(index: number): CardPose {
  const c = FIGMA_HERO_CARDS[index] ?? FIGMA_HERO_CARDS[3]
  const centerX = c.px + c.w / 2 - HERO_STAGE_WIDTH / 2
  const centerY = -(c.py + c.h / 2 - 150)
  const rad = (c.rotDeg * Math.PI) / 180

  return {
    x: centerX * PX_TO_WORLD,
    y: centerY * PX_TO_WORLD - 0.1,
    z: c.z,
    width: c.w * PX_TO_WORLD,
    height: c.h * PX_TO_WORLD,
    rotZ: -rad,
    rotY: (index - 3) * -0.06,
    rotX: 0.02,
  }
}

export function getPortfolioCardPose(index: number): CardPose {
  const wSpec = PORTFOLIO_CARDS[index] ?? PORTFOLIO_CARDS[3]
  const cardWidthPx = 182
  const spacingPx = 194
  const totalWidth = spacingPx * 6
  const centerX = -totalWidth / 2 + wSpec.col * spacingPx

  return {
    x: centerX * PX_TO_WORLD,
    y: wSpec.yOffset * PX_TO_WORLD - 0.32,
    z: 0,
    width: cardWidthPx * PX_TO_WORLD,
    height: wSpec.h * PX_TO_WORLD,
    rotZ: 0,
    rotY: 0,
    rotX: 0,
  }
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}
