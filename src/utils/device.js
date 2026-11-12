import { useEffect, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

// 'mobile' | 'tablet' | 'desktop'
export const getTier = () => {
  const w = window.innerWidth
  if (w < 700) return 'mobile'
  if (w < 1100) return 'tablet'
  return 'desktop'
}

export function useTier() {
  const [tier, setTier] = useState(getTier)
  useEffect(() => {
    let id
    const onResize = () => {
      clearTimeout(id)
      id = setTimeout(() => setTier(getTier()), 150)
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(id)
      window.removeEventListener('resize', onResize)
    }
  }, [])
  return tier
}

// Cek WebGL sekali saja lalu simpan hasilnya
let webglSupport
export function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    webglSupport = !!(window.WebGLRenderingContext && gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}
