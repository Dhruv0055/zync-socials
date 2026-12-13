import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { HeroArtworkItem } from '../data/canvaPortfolio'
import { clamp01, easeOutCubic, lerp } from '../animations/motionConfig'
import { artworkHeightLimit, motionDirectorState, sampleCardTransform } from '../animation/MotionDirector'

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
  const frontMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const hoverAmount = useRef(0)

  const texture = useTexture(item.imageUrl)

  // Preserve exact original image aspect ratio so artwork is NEVER cropped or stretched
  const aspectRatio = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      return img.naturalHeight / img.naturalWidth
    }
    return 1.28
  }, [texture])

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    texture.needsUpdate = true
  }, [texture])

  const distFromCenter = index < 7 ? Math.abs(index - 3) : 0

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return

    const dt = Math.min(0.1, delta)
    motionDirectorState.lastFrameTimeMs = delta * 1000
    const tScroll = motionDirectorState.cinematicProgress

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

    const cardWidth = Math.min(scale, artworkHeightLimit(tScroll) / aspectRatio) * mobileScale * (1 + hoverAmount.current * 0.025)
    const cardHeight = cardWidth * aspectRatio
    group.scale.set(cardWidth, cardHeight, 1)

    const visibleOpacity = opacity * gatherT
    const isVisible = visibleOpacity > 0.01
    group.visible = isVisible
    // Keep a stable shader variant across opacity changes.

    if (backingMatRef.current) {
      backingMatRef.current.opacity = visibleOpacity

    }
    if (frontMatRef.current) {
      frontMatRef.current.opacity = visibleOpacity

    }
  })

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation()
        if (groupRef.current?.visible && (frontMatRef.current?.opacity ?? 0) > 0.7 && motionDirectorState.cinematicProgress < 0.96) {
          onSelect(item)
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        if (!groupRef.current?.visible || (frontMatRef.current?.opacity ?? 0) < 0.7) return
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
          opacity={0}
          transparent
          depthWrite={false}
          color="#F7F8FC"
          roughness={0.55}
          metalness={0.04}
        />
      </mesh>

      <mesh geometry={planeGeometry} position={[0, 0, 0.02]}>
        <meshBasicMaterial
          ref={frontMatRef}
          opacity={0}
          transparent
          depthWrite={false}
          toneMapped={false}
          map={texture}
        />
      </mesh>
    </group>
  )
}
