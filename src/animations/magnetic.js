import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { amp } from '../config.js'
import { isTouch, prefersReducedMotion } from '../utils/device.js'

// Efek magnetic: elemen tertarik mengikuti kursor saat hover. Mengembalikan fungsi cleanup.
export function applyMagnetic(el, strength = 0.35) {
  if (!el || isTouch() || prefersReducedMotion()) return () => {}
  const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.4)' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.4)' })
  const move = (e) => {
    const r = el.getBoundingClientRect()
    xTo((e.clientX - (r.left + r.width / 2)) * strength * amp(1))
    yTo((e.clientY - (r.top + r.height / 2)) * strength * amp(1))
  }
  const leave = () => { xTo(0); yTo(0) }
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', leave)
  return () => {
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', leave)
    gsap.killTweensOf(el)
  }
}

export function useMagnetic(strength = 0.35) {
  const ref = useRef(null)
  useEffect(() => applyMagnetic(ref.current, strength), [strength])
  return ref
}

// Efek tilt 3D mengikuti kursor + parallax pada elemen "layer" di dalamnya.
// Juga mengisi CSS variable --mx / --my untuk cahaya border yang mengikuti kursor.
export function applyTilt(el, { max = 8, layer = null, depth = 16 } = {}) {
  if (!el || isTouch() || prefersReducedMotion()) return () => {}
  gsap.set(el, { transformPerspective: 1000 })
  const opts = { duration: 0.7, ease: 'power3.out' }
  const rx = gsap.quickTo(el, 'rotationX', opts)
  const ry = gsap.quickTo(el, 'rotationY', opts)
  const lx = layer ? gsap.quickTo(layer, 'x', opts) : null
  const ly = layer ? gsap.quickTo(layer, 'y', opts) : null

  const move = (e) => {
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry(px * max * 2 * amp(1))
    rx(-py * max * 2 * amp(1))
    lx?.(-px * depth * amp(1))
    ly?.(-py * depth * amp(1))
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  const leave = () => { rx(0); ry(0); lx?.(0); ly?.(0) }

  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', leave)
  return () => {
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', leave)
    gsap.killTweensOf([el, layer].filter(Boolean))
  }
}
