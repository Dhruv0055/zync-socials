/**
 * Shared mutable state for GlobalAnimatedBackground.
 * Read at 60fps by the GLSL shader / CSS layer without triggering React re-renders.
 */
export const backgroundAnimationState = {
  /** Normalized document scroll progress (0 = top of Hero, 1 = bottom of Contact/Footer) */
  scrollProgress: 0,
  /** Normalized desktop pointer (-1 to 1), disabled on touch devices */
  pointerX: 0,
  pointerY: 0,
  /** Active service index (0..5) for restrained Services spotlight */
  activeServiceIndex: 0,
  /** Whether Services section is currently in view */
  servicesFocusWeight: 0,
}

export interface SectionAtmosphereStop {
  at: number
  base: [number, number, number]
  glow: [number, number, number]
  glowStrength: number
  vignetteStrength: number
}

// RGB normalized 0..1 stops matching Zync's White & Cobalt palette
export const ATMOSPHERE_STOPS: SectionAtmosphereStop[] = [
  // 0.00 Hero: luminous white with subtle periwinkle glow
  {
    at: 0.0,
    base: [0.98, 0.98, 0.988], // #FAFAFC
    glow: [0.706, 0.757, 1.0], // #B4C1FF
    glowStrength: 0.28,
    vignetteStrength: 0.04,
  },
  // 0.16 Selected Portfolio: warm neutral lighting so campaign artwork dominates
  {
    at: 0.16,
    base: [0.984, 0.98, 0.973], // warm neutral #FBF9F8
    glow: [0.94, 0.93, 0.91],
    glowStrength: 0.16,
    vignetteStrength: 0.035,
  },
  // 0.30 Creative Capabilities: soft lavender atmosphere
  {
    at: 0.30,
    base: [0.953, 0.961, 1.0], // #F3F5FF
    glow: [0.706, 0.757, 1.0], // #B4C1FF
    glowStrength: 0.32,
    vignetteStrength: 0.04,
  },
  // 0.44 Brand Collaborations: clean white with subtle grain
  {
    at: 0.44,
    base: [1.0, 1.0, 1.0], // #FFFFFF
    glow: [0.953, 0.961, 1.0],
    glowStrength: 0.12,
    vignetteStrength: 0.025,
  },
  // 0.58 Studio: creative blue-tinted lighting
  {
    at: 0.58,
    base: [0.945, 0.957, 1.0], // #F1F4FF
    glow: [0.137, 0.278, 0.851], // #2347D9 (restrained)
    glowStrength: 0.14,
    vignetteStrength: 0.045,
  },
  // 0.72 Services: restrained moving spotlight
  {
    at: 0.72,
    base: [0.988, 0.99, 1.0],
    glow: [0.706, 0.757, 1.0],
    glowStrength: 0.24,
    vignetteStrength: 0.035,
  },
  // 0.86 Testimonials: minimal white environment
  {
    at: 0.86,
    base: [0.992, 0.994, 1.0],
    glow: [0.953, 0.961, 1.0],
    glowStrength: 0.14,
    vignetteStrength: 0.025,
  },
  // 1.00 Contact: soft cobalt and lavender illumination
  {
    at: 1.0,
    base: [0.953, 0.961, 1.0], // #F3F5FF
    glow: [0.137, 0.278, 0.851], // #2347D9
    glowStrength: 0.18,
    vignetteStrength: 0.04,
  },
]

export function sampleAtmosphere(progress: number): {
  base: [number, number, number]
  glow: [number, number, number]
  glowStrength: number
  vignetteStrength: number
} {
  const p = Math.max(0, Math.min(1, progress))
  for (let i = 0; i < ATMOSPHERE_STOPS.length - 1; i++) {
    const a = ATMOSPHERE_STOPS[i]
    const b = ATMOSPHERE_STOPS[i + 1]
    if (p >= a.at && p <= b.at) {
      const t = (p - a.at) / Math.max(0.0001, b.at - a.at)
      return {
        base: [
          a.base[0] + (b.base[0] - a.base[0]) * t,
          a.base[1] + (b.base[1] - a.base[1]) * t,
          a.base[2] + (b.base[2] - a.base[2]) * t,
        ],
        glow: [
          a.glow[0] + (b.glow[0] - a.glow[0]) * t,
          a.glow[1] + (b.glow[1] - a.glow[1]) * t,
          a.glow[2] + (b.glow[2] - a.glow[2]) * t,
        ],
        glowStrength: a.glowStrength + (b.glowStrength - a.glowStrength) * t,
        vignetteStrength: a.vignetteStrength + (b.vignetteStrength - a.vignetteStrength) * t,
      }
    }
  }
  return ATMOSPHERE_STOPS[ATMOSPHERE_STOPS.length - 1]
}
