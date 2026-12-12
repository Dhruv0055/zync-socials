import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { motionDirectorState, sampleCameraKeyframe } from '../animation/MotionDirector'

export function CameraController({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean
  isMobile: boolean
}) {
  const { camera } = useThree()

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta)
    const kf = sampleCameraKeyframe(motionDirectorState.cinematicProgress)
    const px = reducedMotion || isMobile ? 0 : motionDirectorState.pointerX
    const py = reducedMotion || isMobile ? 0 : motionDirectorState.pointerY

    const targetX = kf.x + px * 0.14
    const targetY = kf.y + py * 0.08
    const targetZ = kf.z

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 6.5, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 6.5, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.5, dt)

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.damp(camera.fov, kf.fov, 6.0, dt)
      if (Math.abs(nextFov - camera.fov) > 0.01) {
        camera.fov = nextFov
        camera.updateProjectionMatrix()
      }
    }

    camera.lookAt(kf.x * 0.35, kf.lookY, 0)
  })

  return null
}
