import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { HeroArtworkItem } from '../data/canvaPortfolio'
import { clamp01, easeOutCubic, lerp } from '../animations/motionConfig'
import { motionDirectorState, sampleCardTransform } from '../animation/MotionDirector'

interface ArtworkCardProps {
  item: HeroArtworkItem
  index: number
  backingGeometry: THREE.ExtrudeGeometry
  planeGeometry: THREE.ShapeGeometry
  reducedMotion: boolean
  isMobile: boolean
  onSelect: (item: HeroArtworkItem) => void
  onHoverChange: (index: number | null) => void
}

const _targetPos = new THREE.Vector3()
const _targetQuat = new THREE.Quaternion()
const _hoverEuler = new THREE.Euler()
const _hoverQuat = new THREE.Quaternion()

export function ArtworkCard({
  item,
  index,
  backingGeometry,
  planeGeometry,
  reducedMotion,
  isMobile,
  onSelect,
  onHoverChange,
}: ArtworkCardProps) {
  const groupRef = useRef<THREE.Group>(null)
  const backingMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const frontMatRef = useRef<THREE.MeshStandardMaterial>(null)
  const hoverAmount = useRef(0)
  const smoothedCinematic = useRef(0)

  const texture = useTexture(item.imageUrl)

  // Preserve exact original image aspect ratio so artwork is NEVER cropped or stretched
  const aspectRatio = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      return Math.max(0.75, Math.min(1.55, img.naturalHeight / img.naturalWidth))
    }
    return 1.28
  }, [texture])

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    texture.needsUpdate = true
  }, [texture])

  const distFromCenter = Math.abs(index - 3)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return

    const dt = Math.min(0.05, delta)
    // Track frame time for performance profiling
    motionDirectorState.lastFrameTimeMs = dt * 1000

    smoothedCinematic.current = THREE.MathUtils.damp(
      smoothedCinematic.current,
      motionDirectorState.cinematicProgress,
      14,
      dt,
    )
    const tScroll = reducedMotion
      ? motionDirectorState.cinematicProgress
      : smoothedCinematic.current

    const rawIntro = reducedMotion
      ? 1
      : Math.max(motionDirectorState.introProgress, clamp01(tScroll * 5))

    const staggerDelay = distFromCenter * 0.08
    const gatherT = easeOutCubic(clamp01((rawIntro - staggerDelay) / 0.5))
    const fanT = easeOutCubic(clamp01((rawIntro - 0.3) / 0.7))

    const { scale, opacity } = sampleCardTransform(index, tScroll, _targetPos, _targetQuat)

    // Blend opening entrance into Beat 0 seamlessly
    const enterX = lerp((index - 3) * 0.35, _targetPos.x, fanT)
    const enterY = lerp(-2.1 + distFromCenter * 0.15, _targetPos.y, gatherT)
    const enterZ = lerp(-0.6 - distFromCenter * 0.06, _targetPos.z, fanT)

    const mobileScale = isMobile ? 0.54 : 1
    const mobileYShift = isMobile ? 0.24 * (1 - clamp01(tScroll * 4)) : 0

    const isHovered = motionDirectorState.hoveredIndex === index
    hoverAmount.current = THREE.MathUtils.damp(hoverAmount.current, isHovered ? 1 : 0, 10, dt)

    group.position.set(
      enterX * mobileScale,
      enterY * mobileScale + mobileYShift + hoverAmount.current * 0.08,
      enterZ + hoverAmount.current * 0.22,
    )

    const pointerTiltX = reducedMotion || isMobile ? 0 : -motionDirectorState.pointerY * 0.03
    const pointerTiltY = reducedMotion || isMobile ? 0 : motionDirectorState.pointerX * 0.04
    _hoverEuler.set(
      pointerTiltX + hoverAmount.current * 0.03,
      pointerTiltY,
      0,
    )
    _hoverQuat.setFromEuler(_hoverEuler)
    group.quaternion.copy(_targetQuat).multiply(_hoverQuat)

    const cardWidth = scale * mobileScale * (1 + hoverAmount.current * 0.035)
    const cardHeight = cardWidth * aspectRatio
    group.scale.set(cardWidth, cardHeight, 1)

    const visibleOpacity = opacity * gatherT
    const isVisible = visibleOpacity > 0.01
    group.visible = isVisible
    const needsBlend = visibleOpacity < 0.99

    if (backingMatRef.current) {
      backingMatRef.current.opacity = visibleOpacity
      if (backingMatRef.current.transparent !== needsBlend) {
        backingMatRef.current.transparent = needsBlend
        backingMatRef.current.needsUpdate = true
      }
    }
    if (frontMatRef.current) {
      frontMatRef.current.opacity = visibleOpacity
      if (frontMatRef.current.transparent !== needsBlend) {
        frontMatRef.current.transparent = needsBlend
        frontMatRef.current.needsUpdate = true
      }
    }
  })

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation()
        if (motionDirectorState.cinematicProgress < 0.92) {
          onSelect(item)
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        motionDirectorState.hoveredIndex = index
        onHoverChange(index)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        if (motionDirectorState.hoveredIndex === index) {
          motionDirectorState.hoveredIndex = -1
        }
        onHoverChange(null)
        document.body.style.cursor = 'auto'
      }}
    >
      <mesh geometry={backingGeometry}>
        <meshStandardMaterial
          ref={backingMatRef}
          color="#F7F8FC"
          roughness={0.55}
          metalness={0.04}
        />
      </mesh>

      <mesh geometry={planeGeometry} position={[0, 0, 0.02]}>
        <meshStandardMaterial
          ref={frontMatRef}
          map={texture}
          roughness={0.48}
          metalness={0.02}
        />
      </mesh>
    </group>
  )
}
