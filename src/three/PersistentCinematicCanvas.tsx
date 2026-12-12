import { Suspense, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HERO_CANVA_CARDS, type HeroArtworkItem } from '../data/canvaPortfolio'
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
}

function CinematicSceneContent({
  reducedMotion,
  isMobile,
  onSelectCard,
  onHoverCard,
}: PersistentCinematicCanvasProps) {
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
          {HERO_CANVA_CARDS.map((item, idx) => (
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
}: PersistentCinematicCanvasProps) {
  return (
    <div
      data-testid="persistent-cinematic-canvas"
      className="pointer-events-none fixed inset-0 z-[5]"
    >
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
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
        />
      </Canvas>
    </div>
  )
}
