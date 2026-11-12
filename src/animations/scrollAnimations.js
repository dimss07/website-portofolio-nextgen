import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { sceneState } from './sceneState.js'
import { amp } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

export function registerGSAP() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
  gsap.config({ nullTargetWarn: false })
  ScrollTrigger.config({ ignoreMobileResize: true })
  sceneState.motion = prefersReducedMotion() ? 0.15 : 1
}

// Sinkronkan progres scroll ke scene 3D
export function trackScroll() {
  const st = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      sceneState.scroll = self.progress
    },
  })
  return () => st.kill()
}

let travelTl

// Transisi antar section: kamera "melompat" (warp) lalu scroll halus ke target.
export function travelTo(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  travelTl?.kill()

  if (prefersReducedMotion()) {
    gsap.to(window, { scrollTo: { y: el, autoKill: false }, duration: 0.01 })
    return
  }

  const overlay = document.getElementById('warp')
  const distance = Math.abs(el.getBoundingClientRect().top)
  const dur = gsap.utils.clamp(1.2, 2.4, 0.9 + distance / 2600)

  travelTl = gsap.timeline()
  travelTl
    .to(sceneState, { warp: 1, duration: dur * 0.45, ease: 'power3.in' }, 0)
    .to(overlay, { opacity: 1, duration: dur * 0.45, ease: 'power3.in' }, 0)
    .to(window, { scrollTo: { y: el, autoKill: false }, duration: dur, ease: 'power3.inOut' }, 0.1)
    .to(sceneState, { warp: 0, duration: dur * 0.6, ease: 'expo.out' }, dur * 0.55)
    .to(overlay, { opacity: 0, duration: dur * 0.6, ease: 'power3.out' }, dur * 0.55)
}

// Satu fungsi untuk semua animasi scroll generik di halaman:
//  - transisi masuk antar section (scrub)
//  - [data-reveal]  : "chars" | "clip" | "stagger" | "up"
//  - [data-parallax]: kecepatan parallax (mis. 0.15)
export function setupPageAnimations(root) {
  if (prefersReducedMotion()) return () => {}

  const ctx = gsap.context(() => {
    // 1) Section transitions — setiap section "mendekat" ke kamera saat masuk viewport
    gsap.utils.toArray('.section[data-transition]', root).forEach((section) => {
      const inner = section.querySelector('.section__inner')
      if (!inner) return
      gsap.set(inner, { transformPerspective: 1400, transformOrigin: '50% 0%' })
      gsap.fromTo(
        inner,
        { opacity: 0, scale: 0.94, y: amp(90), rotationX: amp(5) },
        {
          opacity: 1, scale: 1, y: 0, rotationX: 0, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 40%', scrub: 0.6 },
        },
      )
    })

    // 2) Reveal elemen
    gsap.utils.toArray('[data-reveal]', root).forEach((el) => {
      const type = el.dataset.reveal
      const scrollTrigger = { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      if (type === 'chars') {
        gsap.from(el.querySelectorAll('.char'), {
          yPercent: 115, rotate: amp(8), duration: 1.2, ease: 'expo.out', stagger: 0.022, scrollTrigger,
        })
      } else if (type === 'clip') {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', y: amp(40) },
          { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.3, ease: 'expo.out', scrollTrigger })
      } else if (type === 'stagger') {
        gsap.from(el.children, { y: amp(40), opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1, scrollTrigger })
      } else {
        gsap.from(el, { y: amp(50), opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger })
      }
    })

    // 3) Parallax
    gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15
      gsap.to(el, {
        yPercent: -speed * 100 * Math.max(0.4, 1), ease: 'none',
        scrollTrigger: { trigger: el.closest('.section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  }, root)

  return () => ctx.revert()
}
