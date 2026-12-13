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
  { lead: [1.10, 0.04, 0.45, 3.65, -0.015], support: [-2.25, -0.08, -0.45, 2.70, 0.035] },
  { lead: [-1.25, 0.02, 0.45, 3.75, 0.025], support: [2.15, 0.05, -0.20, 2.60, -0.045] },
  { lead: [-0.95, 0.02, 0.45, 3.85, 0], support: [2.40, 0.02, -0.5, 2.50, 0.015] },
  { lead: [1.30, 0.02, 0.45, 3.65, -0.02], support: [-2.20, 0.06, -0.15, 2.65, 0.025] },
  { lead: [-1.25, 0.02, 0.35, 3.70, 0], support: [2.20, -0.04, 0.0, 2.65, 0] },
  { lead: [1.20, 0.02, 0.35, 3.70, 0.03], support: [-2.20, -0.04, -0.25, 2.70, -0.04] },
] as const

// Shared visual constraints for both WebGL and the DOM projection.
// Preserve the poster's original proportions and leave space above/below for copy.
export function artworkHeightLimit(progress: number): number {
  const t = THREE.MathUtils.smoothstep(progress, 0.14, 0.27)
  return 3.05 + t * 0.60
}

// The reserved image zone is shared by both renderers. No clipping mask is used:
 // scale and reframe artwork to fit the space between the title and the details.
export function campaignFrame(progress: number, width: number, height: number) {
  const portrait = width / height < 1.05
  const short = height <= 540
  const mix = THREE.MathUtils.smoothstep(progress, 0.13, 0.175)
  const overview=1-THREE.MathUtils.smoothstep(progress,.14,.235)
  return { mix, top: (short ? .29 : portrait ? .28 : .225)+overview*(short?.05:portrait?.055:.065),
    bottom: short ? .66 : portrait ? .71 : .80, edge: portrait ? .035 : .075 }
}

// The nearest campaign remains readable until the next one has arrived.
// Crossfade across a broad overlap; never blank out both descriptions.
export function beatLabelOpacity(index: number, progress: number): number {
  const midpoint = (i: number) => (BEAT_ANCHORS[i] + BEAT_ANCHORS[i+1])/2
  const enter = index === 0 ? 1 : THREE.MathUtils.smoothstep(progress, midpoint(index-1)-0.028, midpoint(index-1)+0.028)
  const exit = index === BEAT_ANCHORS.length-1 ? 1 : 1-THREE.MathUtils.smoothstep(progress, midpoint(index)-0.028, midpoint(index)+0.028)
  return enter*exit
}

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
  const leadIndex = [6, 0, 1, 3, 4, 5][project]
  const supportIndex = 7 + project
  // Hazelwolf already has a second hero artwork, so avoid duplicating it.
  const extraHazelwolf = project === 3 && cardIdx === 2
  const layout = CAMPAIGN_LAYOUTS[[5,0,1,2,3,4][project]]
  if (cardIdx === leadIndex || (cardIdx === supportIndex && project !== 3) || extraHazelwolf) {
    const pose = extraHazelwolf ? [2.40, 0.04, -0.4, 2.50, -0.015] :
      cardIdx === leadIndex ? layout.lead : layout.support
    return { x: pose[0], y: pose[1], z: pose[2], scale: pose[3],
      rotX: 0, rotY: pose[4]*0.6, rotZ: pose[4], opacity: 1 }
  }
  const side = cardIdx % 2 === 0 ? 1 : -1
  return { x: side * (2.8 + (cardIdx % 3)*0.25), y: (cardIdx%3-1)*0.35,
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

// One screen-space composition for both renderers, with disjoint artwork lanes.
// Shrinking lanes release space continuously for the next campaign; no ghosted overlays.
export interface CampaignLane { centerX:number; centerY:number; width:number; height:number; opacity:number }
let laneProgress=-1
const laneWeights=new Float64Array(CINEMATIC_ARTWORKS.length)
let laneTotal=0
// Canva chapter order: keep each lead and supporting image together.
const CAMPAIGN_LANE_ORDER=[6,7,0,8,1,9,3,2,10,4,11,5,12] as const
export function sampleCampaignLane(index:number,p:number,width:number,height:number):CampaignLane {
  if(p!==laneProgress){
    laneProgress=p;laneTotal=0
    for(let j=0;j<CARD_CHANNELS.length;j++){
      const c=CARD_CHANNELS[j]
      const a=Math.max(0,Math.min(1,sampleScalar(c.opacity,p,true)))
      const scale=Math.max(.01,sampleScalar(c.scale,p,true))
      laneWeights[j]=Math.pow(a,2.4)*scale
      laneTotal+=laneWeights[j]
    }
  }
  const frame=campaignFrame(p,width,height)
  const available=1-2*frame.edge
  let before=0
  for(const j of CAMPAIGN_LANE_ORDER){if(j===index)break;before+=laneWeights[j]}
  const total=Math.max(.00001,laneTotal)
  const share=laneWeights[index]/total*available
  const centerX=frame.edge+before/total*available+share/2
  const raw=sampleScalar(CARD_CHANNELS[index].opacity,p,true)
  // No translucent overlays: fade only the small arriving/departing artwork.
  const opacity=THREE.MathUtils.smoothstep(raw,.06,.58)*(1-THREE.MathUtils.smoothstep(p,.965,1))
  return {centerX,centerY:(frame.top+frame.bottom)/2,width:Math.max(0,share-Math.min(.016,share*.12))*width,
    height:(frame.bottom-frame.top)*height*.96,opacity}
}
