import { useEffect } from 'react'
import { motionDirectorState } from '../../animation/MotionDirector'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'

/**
 * Scroll & pointer tracker for MotionDirector, plus pure-CSS gradient fallback
 * when WebGL is unavailable. Fine grain & vignette are rendered inside
 * AtmosphericBackgroundMesh to avoid expensive full-screen SVG compositor blending.
 */
export function GlobalAnimatedBackground() {
  const reducedMotion = useReducedMotion()
  const isTouch = useMediaQuery('(pointer: coarse)')
  const { supported: webglSupported } = useWebGLSupport()

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - document.documentElement.clientHeight,
      )
      motionDirectorState.globalScrollProgress = Math.max(0, Math.min(1, scrollTop / maxScroll))
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })

    const onPointerMove = (e: PointerEvent) => {
      if (isTouch || reducedMotion) return
      motionDirectorState.pointerX = (e.clientX / window.innerWidth) * 2 - 1
      motionDirectorState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    if (!isTouch && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [isTouch, reducedMotion])

  return (
    <div
      data-testid="global-animated-background"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[6] overflow-hidden"
    >
      {!webglSupported && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 50% 45%, #FFFFFF 0%, rgba(255,255,255,0.6) 55%, transparent 100%), radial-gradient(50% 50% at 78% 68%, rgba(180,193,255,0.34) 0%, rgba(243,245,255,0.5) 55%, #FAFAFC 100%)',
          }}
        />
      )}
    </div>
  )
}
