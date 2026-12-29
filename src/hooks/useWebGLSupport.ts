import { useState } from 'react'

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

/**
 * Safely detects WebGL availability so non-WebGL devices can render a fallback.
 */
export function useWebGLSupport(): boolean {
  const [isSupported] = useState<boolean>(() => detectWebGLSupport())
  return isSupported
}
