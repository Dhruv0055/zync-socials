import * as THREE from 'three'
import { getHeroCardPose, getPortfolioCardPose, lerp } from '../animations/motionConfig'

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

// C1-continuous Catmull-Rom spline for camera position (zero velocity stalls at beat boundaries)
const CAMERA_SPLINE = new THREE.CatmullRomCurve3(
  CAMERA_KEYFRAMES.map((k) => new THREE.Vector3(k.x, k.y, k.z)),
  false,
  'catmullrom',
  0.45,
)

const _camPosOut = new THREE.Vector3()

export function sampleCameraKeyframe(p: number): CameraKeyframe {
  const clamped = Math.max(0, Math.min(1, p))
  CAMERA_SPLINE.getPoint(clamped, _camPosOut)

  for (let i = 0; i < BEAT_ANCHORS.length - 1; i++) {
    const a = BEAT_ANCHORS[i]
    const b = BEAT_ANCHORS[i + 1]
    if (clamped >= a && clamped <= b) {
      const t = (clamped - a) / Math.max(0.0001, b - a)
      return {
        x: _camPosOut.x,
        y: _camPosOut.y,
        z: _camPosOut.z,
        lookY: lerp(CAMERA_KEYFRAMES[i].lookY, CAMERA_KEYFRAMES[i + 1].lookY, t),
        fov: lerp(CAMERA_KEYFRAMES[i].fov, CAMERA_KEYFRAMES[i + 1].fov, t),
      }
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1]
  return { x: _camPosOut.x, y: _camPosOut.y, z: _camPosOut.z, lookY: last.lookY, fov: last.fov }
}

function getCardPoseAtBeat(cardIdx: number, beatIdx: number): CardKeyframePose {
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

  const projectLeadCard = [0, 1, 3, 4, 5, 6][beatIdx - 2] ?? 3
  const isLead = cardIdx === projectLeadCard
  const offsetFromLead = cardIdx - projectLeadCard
  const leadX = beatIdx % 2 === 0 ? 1.45 : -1.45

  if (isLead) {
    return {
      x: leadX,
      y: 0.04,
      z: 0.7,
      scale: 2.02, // Generous frustum margin so tall posters never clip top/bottom
      rotX: 0.01,
      rotY: beatIdx % 2 === 0 ? -0.07 : 0.07,
      rotZ: 0,
      opacity: 1,
    }
  }

  const sideSign = offsetFromLead < 0 ? -1 : 1
  const rank = Math.abs(offsetFromLead)
  return {
    x: leadX + sideSign * (1.85 + rank * 0.85),
    y: ((cardIdx % 3) - 1) * 0.68,
    z: -1.4 - rank * 0.35,
    scale: 1.02,
    rotX: 0.02,
    rotY: sideSign * -0.14,
    rotZ: (cardIdx - 3) * -0.03,
    opacity: 0.52,
  }
}

// Pre-compute all 7 cards x 9 beats poses & quaternions once at module load (zero per-frame allocations)
const PRECOMPUTED_POSES: CardKeyframePose[][] = Array.from({ length: 7 }, (_, cardIdx) =>
  Array.from({ length: BEAT_ANCHORS.length }, (_, beatIdx) => getCardPoseAtBeat(cardIdx, beatIdx)),
)

const PRECOMPUTED_QUATS: THREE.Quaternion[][] = PRECOMPUTED_POSES.map((beats) =>
  beats.map((p) => new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rotX, p.rotY, p.rotZ))),
)

const PRECOMPUTED_SPLINES: THREE.CatmullRomCurve3[] = PRECOMPUTED_POSES.map(
  (beats) =>
    new THREE.CatmullRomCurve3(
      beats.map((p) => new THREE.Vector3(p.x, p.y, p.z)),
      false,
      'catmullrom',
      0.45,
    ),
)

export function sampleCardTransform(
  cardIdx: number,
  progress: number,
  outPos: THREE.Vector3,
  outQuat: THREE.Quaternion,
): { scale: number; opacity: number } {
  const clamped = Math.max(0, Math.min(1, progress))
  PRECOMPUTED_SPLINES[cardIdx].getPoint(clamped, outPos)

  const beats = PRECOMPUTED_POSES[cardIdx]
  const quats = PRECOMPUTED_QUATS[cardIdx]

  for (let i = 0; i < BEAT_ANCHORS.length - 1; i++) {
    const a = BEAT_ANCHORS[i]
    const b = BEAT_ANCHORS[i + 1]
    if (clamped >= a && clamped <= b) {
      const t = (clamped - a) / Math.max(0.0001, b - a)
      outQuat.slerpQuaternions(quats[i], quats[i + 1], t)
      return {
        scale: lerp(beats[i].scale, beats[i + 1].scale, t),
        opacity: lerp(beats[i].opacity, beats[i + 1].opacity, t),
      }
    }
  }

  const lastIdx = beats.length - 1
  outQuat.copy(quats[lastIdx])
  return { scale: beats[lastIdx].scale, opacity: beats[lastIdx].opacity }
}
