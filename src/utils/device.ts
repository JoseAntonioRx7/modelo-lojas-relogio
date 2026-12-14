import type { Quality } from '../three/materials/materials'

let webglCache: boolean | null = null

export function hasWebGL(): boolean {
  if (webglCache !== null) return webglCache
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    webglCache = !!gl
    const lose = gl && (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')
    lose?.loseContext()
  } catch {
    webglCache = false
  }
  return webglCache
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Heurística simples de capacidade do dispositivo para escolher a qualidade 3D. */
export function detectQuality(): Quality {
  if (typeof window === 'undefined') return 'low'
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const small = window.innerWidth < 1024
  const nav = navigator as Navigator & { deviceMemory?: number }
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4
  return (coarse && small) || lowMem || fewCores ? 'low' : 'high'
}
