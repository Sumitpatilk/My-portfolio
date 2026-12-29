import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { HeroCore3D } from './HeroCore3D'
import { WebGLFallback } from './WebGLFallback'

/**
 * Isolated 3D Canvas wrapper with WebGL detection, mobile fallback, and DPR clamping.
 */
export default function SceneCanvas() {
  const webglSupported = useWebGLSupport()
  const reducedMotion = useReducedMotion()
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false
    }
    return window.innerWidth < 640
  })

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 640)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!webglSupported) {
    return <WebGLFallback label="3D Workspace Unavailable (No WebGL)" />
  }

  if (isMobileViewport) {
    return <WebGLFallback label="Interactive 3D Workspace (Desktop View)" />
  }

  return (
    <div className="h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50 shadow-[0_0_60px_rgba(14,165,233,0.12)]">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 5.6], fov: 44 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <HeroCore3D reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
