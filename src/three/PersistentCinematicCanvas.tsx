import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { HeroArtworkItem } from '../data/canvaPortfolio'
import { CINEMATIC_ARTWORKS } from '../animation/MotionDirector'
import { AtmosphericBackgroundMesh } from './AtmosphericBackgroundMesh'
import { ArtworkCard } from './ArtworkCard'
import { CameraController } from './CameraController'
import { SceneLighting } from './SceneLighting'
import {
  createUnitArtworkPlaneGeometry,
  createUnitCardBackingGeometry,
} from './roundedCardGeometry'

declare global {
  interface Window {
    __ZYNC_PERF__?: {
      calls: number
      triangles: number
      geometries: number
      textures: number
    }
  }
}

function PerfTelemetry() {
  const { gl } = useThree()
  useFrame(() => {
    window.__ZYNC_PERF__ = {
      calls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      geometries: gl.info.memory.geometries,
      textures: gl.info.memory.textures,
    }
  })
  return null
}

interface PersistentCinematicCanvasProps {
  reducedMotion: boolean
  isMobile: boolean
  onSelectCard: (item: HeroArtworkItem) => void
  onHoverCard: (index: number | null) => void
  onReady: () => void
  onFailure: () => void
}

function SceneReady({ onReady }: {onReady: () => void}) {
  useEffect(() => { onReady() }, [onReady])
  return null
}

function CinematicSceneContent({
  reducedMotion,
  isMobile,
  onSelectCard,
  onHoverCard,
  onReady,
  onFailure,
}: PersistentCinematicCanvasProps) {
  const { gl } = useThree()
  useEffect(() => {
    const canvas = gl.domElement
    const lost = (e: Event) => { e.preventDefault(); onFailure() }
    canvas.addEventListener('webglcontextlost', lost)
    return () => canvas.removeEventListener('webglcontextlost', lost)
  }, [gl, onFailure])
  const backingGeometry = useMemo(() => createUnitCardBackingGeometry(), [])
  const planeGeometry = useMemo(() => createUnitArtworkPlaneGeometry(), [])

  useEffect(() => {
    return () => {
      backingGeometry.dispose()
      planeGeometry.dispose()
    }
  }, [backingGeometry, planeGeometry])

  return (
    <>
      <PerfTelemetry />
      <AtmosphericBackgroundMesh reducedMotion={reducedMotion} isMobile={isMobile} />
      <SceneLighting isMobile={isMobile} />
      <CameraController reducedMotion={reducedMotion} isMobile={isMobile} />
      <Suspense fallback={null}>
        <group>
          <SceneReady onReady={onReady} />
          {CINEMATIC_ARTWORKS.map((item, idx) => (
            <ArtworkCard
              key={item.id}
              item={item}
              index={idx}
              backingGeometry={backingGeometry}
              planeGeometry={planeGeometry}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onSelect={onSelectCard}
              onHoverChange={onHoverCard}
            />
          ))}
        </group>
      </Suspense>
    </>
  )
}

export function PersistentCinematicCanvas({
  reducedMotion,
  isMobile,
  onSelectCard,
  onHoverCard,
  onReady,
  onFailure,
}: PersistentCinematicCanvasProps) {
  const [inStage,setInStage] = useState(true)
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setInStage(entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      data-testid="persistent-cinematic-canvas"
      className={`pointer-events-none fixed inset-0 z-[5] transition-opacity duration-500 ${inStage ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        frameloop={inStage ? "always" : "never"}
        dpr={isMobile ? 1 : [1, 1.25]}
        camera={{ position: [0, 0, 9.2], fov: 38, near: 0.1, far: 50 }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
      >
        <CinematicSceneContent
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          onSelectCard={onSelectCard}
          onHoverCard={onHoverCard}
          onReady={onReady}
          onFailure={onFailure}
        />
      </Canvas>
    </div>
  )
}
