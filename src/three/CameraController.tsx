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

  useFrame(() => {
    const kf = sampleCameraKeyframe(motionDirectorState.cinematicProgress)
    const px = reducedMotion || isMobile ? 0 : motionDirectorState.pointerX
    const py = reducedMotion || isMobile ? 0 : motionDirectorState.pointerY

    const targetX = kf.x + px * 0.14
    const targetY = kf.y + py * 0.08
    const targetZ = kf.z

    camera.position.set(targetX, targetY, targetZ)
    if (camera instanceof THREE.PerspectiveCamera) {
      const fov = THREE.MathUtils.radToDeg(2 * Math.atan(
        Math.tan(THREE.MathUtils.degToRad(kf.fov / 2)) * Math.max(1, 1.62 / camera.aspect)
      ))
      if (Math.abs(fov - camera.fov) > 0.01) {
        camera.fov = fov
        camera.updateProjectionMatrix()
      }
    }

    camera.lookAt(kf.x * 0.35, kf.lookY, 0)
    camera.updateMatrixWorld()
  }, -1)

  return null
}
