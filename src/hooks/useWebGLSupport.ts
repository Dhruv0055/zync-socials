import { useEffect, useState } from 'react'

export interface WebGLSupportState {
  supported: boolean
  checked: boolean
  isSoftwareRenderer: boolean
}

export function useWebGLSupport(): WebGLSupportState {
  const [state, setState] = useState<WebGLSupportState>({
    supported: true,
    checked: false,
    isSoftwareRenderer: false,
  })

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl')

      if (!gl) {
        setState({ supported: false, checked: true, isSoftwareRenderer: false })
        return
      }

      const webgl = gl as WebGLRenderingContext
      const debugInfo = webgl.getExtension('WEBGL_debug_renderer_info')
      const renderer = debugInfo
        ? String(webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
        : ''
      const isSoftwareRenderer = /swiftshader|llvmpipe|software|microsoft basic render/i.test(renderer)

      setState({
        supported: true,
        checked: true,
        isSoftwareRenderer,
      })
    } catch {
      setState({ supported: false, checked: true, isSoftwareRenderer: false })
    }
  }, [])

  return state
}
