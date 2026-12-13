import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { motionDirectorState } from '../animation/MotionDirector'
import { sampleAtmosphere } from '../animations/backgroundState'

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`

// Optimized analytical trigonometric diffusion + single-hash screen grain (~3x faster than multi-octave noise)
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform vec3 uBaseColor;
  uniform vec3 uGlowColor;
  uniform float uGlowStrength;
  uniform float uVignetteStrength;
  uniform float uServiceOffset;

  float fastGrain(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 uv = vUv;

    float driftX = sin(uTime * 0.14 + uScroll * 2.4) * 0.08;
    float driftY = cos(uTime * 0.11 + uScroll * 1.8) * 0.07;
    vec2 pointerShift = uPointer * 0.11;

    vec2 waveCenter = vec2(0.68 + driftX, 0.36 + driftY - uServiceOffset * 0.18) + pointerShift * 0.6;
    float waveDist = length((uv - waveCenter) * aspect);
    float organic = sin(uv.x * 4.5 + uTime * 0.08) * cos(uv.y * 3.8 + uScroll * 2.0) * 0.11;
    float diffusedWave = (1.0 - smoothstep(0.05, 0.95, waveDist + organic));

    vec2 centerSpotlight = vec2(0.5 + pointerShift.x * 0.45, 0.5 + pointerShift.y * 0.35);
    float spotDist = length((uv - centerSpotlight) * aspect);
    float centralBloom = (1.0 - smoothstep(0.0, 0.62, spotDist));

    float grain = fastGrain(gl_FragCoord.xy + fract(uTime * 0.02));
    float stippleMask = (0.25 + diffusedWave * 0.75) * (grain * 0.032);

    vec3 col = mix(uBaseColor, uGlowColor, diffusedWave * uGlowStrength);
    col = mix(col, vec3(1.0), centralBloom * 0.42);
    col -= vec3(stippleMask * 0.16);

    float vigDist = length((uv - vec2(0.5)) * vec2(1.15, 1.05));
    float vignette = smoothstep(0.48, 1.05, vigDist) * uVignetteStrength;
    col -= vec3(vignette);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`

export function AtmosphericBackgroundMesh({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean
  isMobile: boolean
}) {
  const { size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uBaseColor: { value: new THREE.Color('#FAFAFC') },
      uGlowColor: { value: new THREE.Color('#B4C1FF') },
      uGlowStrength: { value: 0.28 },
      uVignetteStrength: { value: 0.04 },
      uServiceOffset: { value: 0 },
    }),
    [],
  )

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height)
  }, [size.width, size.height, uniforms])

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta)
    if (!reducedMotion) {
      uniforms.uTime.value += dt
    }

    const scrollP = motionDirectorState.globalScrollProgress
    uniforms.uScroll.value = scrollP

    const atmo = sampleAtmosphere(scrollP)
    uniforms.uBaseColor.value.setRGB(atmo.base[0], atmo.base[1], atmo.base[2])
    uniforms.uGlowColor.value.setRGB(atmo.glow[0], atmo.glow[1], atmo.glow[2])
    uniforms.uGlowStrength.value = atmo.glowStrength
    uniforms.uVignetteStrength.value = atmo.vignetteStrength

    const targetPx = isMobile || reducedMotion ? 0 : motionDirectorState.pointerX
    const targetPy = isMobile || reducedMotion ? 0 : motionDirectorState.pointerY
    uniforms.uPointer.value.x = THREE.MathUtils.damp(uniforms.uPointer.value.x, targetPx, 4.5, dt)
    uniforms.uPointer.value.y = THREE.MathUtils.damp(uniforms.uPointer.value.y, targetPy, 4.5, dt)

    const targetService = (motionDirectorState.activeServiceIndex - 2.5) * 0.25
    uniforms.uServiceOffset.value = THREE.MathUtils.damp(
      uniforms.uServiceOffset.value,
      targetService,
      4.0,
      dt,
    )
  })

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}
