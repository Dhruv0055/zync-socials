import * as THREE from 'three'
import { CANVA_CASE_STUDIES, HERO_CANVA_CARDS, type HeroArtworkItem } from '../data/canvaPortfolio'
import { getHeroCardPose, getPortfolioCardPose } from '../animations/motionConfig'

export interface CardKeyframePose {
  x: number
  y: number
  z: number
  scale: number
  rotX: number
  rotY: number
  rotZ: number
  opacity: number
}

export interface CameraKeyframe {
  x: number
  y: number
  z: number
  lookY: number
  fov: number
}

/**
 * Centralized single source of truth for the entire continuous homepage motion.
 * Read at 60fps inside Three.js useFrame without triggering React re-renders.
 */
export const motionDirectorState = {
  globalScrollProgress: 0,
  cinematicProgress: 0,
  introProgress: 0,
  pointerX: 0,
  pointerY: 0,
  hoveredIndex: -1,
  activeServiceIndex: 0,
  lastFrameTimeMs: 16.6,
}

export const BEAT_ANCHORS = [0.0, 0.14, 0.27, 0.40, 0.53, 0.66, 0.79, 0.91, 1.0] as const

// Stable supplemental artworks: original supporting creative per project.
export const CINEMATIC_ARTWORKS: HeroArtworkItem[] = [
  ...HERO_CANVA_CARDS,
  ...CANVA_CASE_STUDIES.map((study) => {
    const image = study.galleryImages.find((entry) => entry.url !== study.coverImage && !entry.url.includes('grid')) ?? study.galleryImages[0]
    return { id: 'support-' + study.id, slug: study.slug, title: image.caption, client: study.name,
      category: study.category, imageUrl: image.url, altText: study.name + ' — ' + image.caption,
      accentColor: study.palette.accent }
  }),
]

// Non-uniform Hermite timeline: derivatives are in global scroll units.
function interval(p: number): number {
  for (let i = 0; i < BEAT_ANCHORS.length - 2; i++) if (p < BEAT_ANCHORS[i + 1]) return i
  return BEAT_ANCHORS.length - 2
}
function sampleScalar(values: readonly number[], p: number, monotone = false): number {
  const i = interval(p), a = BEAT_ANCHORS[i], b = BEAT_ANCHORS[i + 1]
  const h = b - a, t = (p - a) / h, t2 = t*t, t3 = t2*t
  const slope = (k: number) => (values[k+1] - values[k]) / (BEAT_ANCHORS[k+1] - BEAT_ANCHORS[k])
  const tangent = (k: number) => {
    if (k === 0 || k === values.length - 1) return 0
    const l = slope(k-1), r = slope(k)
    if (monotone) return l*r <= 0 ? 0 : 2*l*r/(l+r)
    return (values[k+1]-values[k-1]) / (BEAT_ANCHORS[k+1]-BEAT_ANCHORS[k-1])
  }
  return (2*t3-3*t2+1)*values[i] + (t3-2*t2+t)*h*tangent(i)
    + (-2*t3+3*t2)*values[i+1] + (t3-t2)*h*tangent(i+1)
}

const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { x: 0, y: 0, z: 9.2, lookY: 0, fov: 38 },
  { x: 0, y: -0.1, z: 9.7, lookY: -0.1, fov: 38 },
  { x: 0.35, y: 0.04, z: 8.4, lookY: 0.0, fov: 37 },
  { x: -0.32, y: 0.06, z: 8.5, lookY: 0.02, fov: 37 },
  { x: 0.26, y: -0.03, z: 8.2, lookY: 0.0, fov: 36 },
  { x: -0.28, y: 0.02, z: 8.4, lookY: 0.0, fov: 37 },
  { x: 0.22, y: 0.05, z: 8.6, lookY: 0.03, fov: 38 },
  { x: 0, y: 0.0, z: 8.9, lookY: 0.0, fov: 38 },
  { x: 0, y: 1.4, z: 9.6, lookY: 1.2, fov: 40 },
]

const CAMERA_CHANNELS = {
  x: CAMERA_KEYFRAMES.map(k => k.x), y: CAMERA_KEYFRAMES.map(k => k.y),
  z: CAMERA_KEYFRAMES.map(k => k.z), lookY: CAMERA_KEYFRAMES.map(k => k.lookY),
  fov: CAMERA_KEYFRAMES.map(k => k.fov),
}
export function sampleCameraKeyframe(p: number): CameraKeyframe {
  const t = Math.max(0, Math.min(1,p))
  return { x: sampleScalar(CAMERA_CHANNELS.x,t), y: sampleScalar(CAMERA_CHANNELS.y,t),
    z: sampleScalar(CAMERA_CHANNELS.z,t,true), lookY: sampleScalar(CAMERA_CHANNELS.lookY,t),
    fov: sampleScalar(CAMERA_CHANNELS.fov,t,true) }
}

// Six editorial arrangements; each foreground uses its own campaign.
const CAMPAIGN_LAYOUTS = [
  { lead: [0.5, 0.05, 0.45, 2.95, -0.025], support: [-2.25, -0.25, -0.45, 1.80, 0.085] },
  { lead: [-0.85, 0.05, 0.45, 2.75, 0.065], support: [1.85, 0.12, -0.2, 2.15, -0.095] },
  { lead: [0.0, 0.02, 0.45, 3.15, 0], support: [-2.75, -0.25, -0.5, 1.65, 0.015] },
  { lead: [1.1, 0.08, 0.45, 2.85, -0.035], support: [-1.8, 0.25, -0.15, 2.1, 0.055] },
  { lead: [-1.2, 0.0, 0.35, 2.75, 0], support: [1.85, -0.1, 0.0, 2.15, 0] },
  { lead: [0.85, 0.1, 0.35, 2.85, 0.06], support: [-1.95, -0.12, -0.25, 2.1, -0.1] },
] as const
function getCardPoseAtBeat(cardIdx: number, beatIdx: number): CardKeyframePose {
  if (cardIdx >= 7 && (beatIdx < 2 || beatIdx === 8)) {
    return { x: (cardIdx % 2 === 0 ? 1 : -1) * 4.3, y: beatIdx === 8 ? 3 : -1.2,
      z: -2.8, scale: 1.15, rotX: 0, rotY: 0, rotZ: 0, opacity: 0 }
  }
  if (beatIdx === 0) {
    const h = getHeroCardPose(cardIdx)
    return {
      x: h.x,
      y: h.y,
      z: h.z,
      scale: h.width,
      rotX: h.rotX,
      rotY: h.rotY,
      rotZ: h.rotZ,
      opacity: 1,
    }
  }

  if (beatIdx === 1) {
    const w = getPortfolioCardPose(cardIdx)
    return {
      x: w.x,
      y: w.y,
      z: w.z,
      scale: w.width * 1.04,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      opacity: 1,
    }
  }

  if (beatIdx === 8) {
    const w = getPortfolioCardPose(cardIdx)
    return {
      x: w.x * 1.15,
      y: 6.2 + Math.abs(cardIdx - 3) * 0.4,
      z: -1.2,
      scale: w.width * 0.9,
      rotX: -0.08,
      rotY: 0,
      rotZ: (cardIdx - 3) * 0.04,
      opacity: 0,
    }
  }

  const project = beatIdx - 2
  const leadIndex = [0, 1, 3, 4, 5, 6][project]
  const supportIndex = 7 + project
  // Hazelwolf already has a second hero artwork, so avoid duplicating it.
  const extraHazelwolf = project === 2 && cardIdx === 2
  const layout = CAMPAIGN_LAYOUTS[project]
  if (cardIdx === leadIndex || (cardIdx === supportIndex && project !== 2) || extraHazelwolf) {
    const pose = extraHazelwolf ? [2.55, 0.12, -0.4, 1.85, -0.035] :
      cardIdx === leadIndex ? layout.lead : layout.support
    return { x: pose[0], y: pose[1], z: pose[2], scale: pose[3],
      rotX: 0, rotY: pose[4]*0.6, rotZ: pose[4], opacity: 1 }
  }
  const side = cardIdx % 2 === 0 ? 1 : -1
  return { x: side * (3.6 + (cardIdx % 3)*0.35), y: (cardIdx%3-1)*0.45,
    z: -2.8, scale: 1.15, rotX: 0, rotY: side*0.12, rotZ: side*0.08, opacity: 0 }
}

// Pre-compute all 7 cards x 9 beats poses & quaternions once at module load (zero per-frame allocations)
const PRECOMPUTED_POSES: CardKeyframePose[][] = Array.from({ length: CINEMATIC_ARTWORKS.length }, (_, cardIdx) =>
  Array.from({ length: BEAT_ANCHORS.length }, (_, beatIdx) => getCardPoseAtBeat(cardIdx, beatIdx)),
)

const PRECOMPUTED_QUATS: THREE.Quaternion[][] = PRECOMPUTED_POSES.map((beats) =>
  beats.map((p) => new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rotX, p.rotY, p.rotZ))),
)

const CARD_CHANNELS = PRECOMPUTED_POSES.map(beats => ({
  x: beats.map(k=>k.x), y: beats.map(k=>k.y), z: beats.map(k=>k.z),
  scale: beats.map(k=>k.scale), opacity: beats.map(k=>k.opacity),
}))
export function sampleCardTransform(cardIdx: number, progress: number, outPos: THREE.Vector3, outQuat: THREE.Quaternion): { scale: number; opacity: number } {
  const p = Math.max(0,Math.min(1,progress)), i = interval(p)
  const t = (p-BEAT_ANCHORS[i])/(BEAT_ANCHORS[i+1]-BEAT_ANCHORS[i])
  const eased = t*t*(3-2*t)
  const c = CARD_CHANNELS[cardIdx], q = PRECOMPUTED_QUATS[cardIdx]
  outPos.set(sampleScalar(c.x,p,true),sampleScalar(c.y,p,true),sampleScalar(c.z,p,true))
  outQuat.slerpQuaternions(q[i],q[i+1],eased)
  return {scale: Math.max(0.01,sampleScalar(c.scale,p,true)),
    opacity: Math.max(0,Math.min(1,sampleScalar(c.opacity,p,true)))}
}
