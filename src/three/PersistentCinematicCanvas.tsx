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
  const planeGeometry = useMemo(() => createUnitArtworkPlaneGeometry(), [])

  useEffect(() => {
    return () => {
      planeGeometry.dispose()
    }
  }, [planeGeometry])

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
    const chapters=['hero','campaigns'].map(id=>document.getElementById(id)).filter((el):el is HTMLElement=>!!el)
    const layer=document.querySelector<HTMLElement>('[data-testid="persistent-cinematic-canvas"]')
    let previous=true
    const update=()=>{
      const vh=window.innerHeight
      const coverage=Math.max(0,...chapters.map(el=>{
        const r=el.getBoundingClientRect()
        return Math.max(0,Math.min(vh,r.bottom)-Math.max(0,r.top))/vh
      }))
      const alpha=Math.max(0,Math.min(1,(coverage-.6)/.32))
      if(layer) layer.style.opacity=String(alpha)
      const visible=alpha>0
      if(previous!==visible){previous=visible;setInStage(visible)}
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  }, [])
  return () => observer.disconnect()
  }, [])
  return (
    <div
      data-testid="persistent-cinematic-canvas"
      className="pointer-events-none fixed inset-0 z-[5]"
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
