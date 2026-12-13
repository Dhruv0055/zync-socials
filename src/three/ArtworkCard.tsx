import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { HeroArtworkItem } from '../data/canvaPortfolio'
import { clamp01, easeOutCubic, lerp } from '../animations/motionConfig'
import { artworkHeightLimit, campaignFrame, motionDirectorState, sampleCardTransform, sampleCampaignLane } from '../animation/MotionDirector'

interface ArtworkCardProps {
  item: HeroArtworkItem
  index: number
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
const _frameCenter = new THREE.Vector3()
const _frameCorner = new THREE.Vector3()
const _frameTarget = new THREE.Vector3()
const _laneRight = new THREE.Vector3()

export function ArtworkCard({
  item,
  index,
  planeGeometry,
  reducedMotion,
  isMobile,
  onSelect,
  onHoverChange,
}: ArtworkCardProps) {
  const groupRef = useRef<THREE.Group>(null)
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

  useFrame(({ camera, size }, delta) => {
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

    // Project all four corners, then fit the entire card inside the artwork-only
    // band. This handles perspective, pointer tilt and intermediate scroll frames.
    const frame = campaignFrame(tScroll, size.width, size.height)
    if (frame.mix > 0 && opacity > 0.001) {
      _frameCenter.copy(group.position).project(camera)
      let hx = 0, hy = 0
      for (let sx = -1; sx <= 1; sx += 2) {
        for (let sy = -1; sy <= 1; sy += 2) {
          _frameCorner.set(sx * cardWidth * 0.515, sy * cardHeight * 0.515, 0.04)
            .applyQuaternion(group.quaternion).add(group.position).project(camera)
          hx = Math.max(hx, Math.abs(_frameCorner.x - _frameCenter.x))
          hy = Math.max(hy, Math.abs(_frameCorner.y - _frameCenter.y))
        }
      }
      const left = -1 + frame.edge * 2, right = 1 - frame.edge * 2
      const top = 1 - frame.top * 2, bottom = 1 - frame.bottom * 2
      const fit = Math.min(1, (right-left)/(2*Math.max(hx,0.001)), (top-bottom)/(2*Math.max(hy,0.001)))
      const factor = lerp(1,fit,frame.mix)
      group.scale.set(cardWidth*factor,cardHeight*factor,1)
      const boundedX = THREE.MathUtils.clamp(_frameCenter.x,left+hx*fit,right-hx*fit)
      const boundedY = THREE.MathUtils.clamp(_frameCenter.y,bottom+hy*fit,top-hy*fit)
      _frameTarget.set(lerp(_frameCenter.x,boundedX,frame.mix),lerp(_frameCenter.y,boundedY,frame.mix),_frameCenter.z).unproject(camera)
      group.position.copy(_frameTarget)
    }

    let visibleOpacity = opacity * gatherT
    if(tScroll>=.14){
      const lane=sampleCampaignLane(index,tScroll,size.width,size.height)
      const w=Math.min(lane.width,lane.height/aspectRatio)
      if(w>.1 && lane.opacity>.001){
        // Unproject the center and edge at the original camera depth. Face the
        // camera so the exact original artwork fits within its assigned lane.
        _frameCenter.copy(group.position).project(camera)
        const nx=lane.centerX*2-1,ny=1-lane.centerY*2
        _frameTarget.set(nx,ny,_frameCenter.z).unproject(camera)
        _laneRight.set(nx+w/size.width,ny,_frameCenter.z).unproject(camera)
        const worldWidth=_frameTarget.distanceTo(_laneRight)*2
        group.position.copy(_frameTarget)
        group.quaternion.copy(camera.quaternion)
        group.scale.set(worldWidth,worldWidth*aspectRatio,1)
      }
      visibleOpacity=w>.1?lane.opacity:0
    }
    const isVisible = visibleOpacity > 0.01
    group.visible = isVisible
    // Keep a stable shader variant across opacity changes.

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

      <mesh geometry={planeGeometry} position={[0, 0, 0]}>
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
