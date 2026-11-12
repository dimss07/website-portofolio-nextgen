import gsap from 'gsap'
import { amp } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

// Dipanggil sebelum loading selesai: sembunyikan elemen hero agar siap dianimasikan.
export function prepareHero(root) {
  if (prefersReducedMotion()) return
  const q = gsap.utils.selector(root)
  gsap.set(q('.hero__name .char'), { yPercent: 115, rotate: amp(10) })
  gsap.set(q('[data-hero]'), { opacity: 0, y: amp(30) })
  gsap.set(q('.hero__line'), { scaleX: 0 })
}

// Dipanggil saat loading screen mulai terbuka.
export function playHeroIntro(root) {
  if (prefersReducedMotion()) return null
  const q = gsap.utils.selector(root)
  return gsap
    .timeline({ defaults: { ease: 'power4.out' } })
    .to(q('[data-hero="eyebrow"]'), { opacity: 1, y: 0, duration: 1 })
    .to(q('.hero__name .char'), { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.04, ease: 'expo.out' }, '-=0.6')
    .to(q('.hero__line'), { scaleX: 1, duration: 1.4, ease: 'expo.out' }, '-=1.1')
    .to(q('[data-hero="role"]'), { opacity: 1, y: 0, duration: 1 }, '-=1')
    .to(q('[data-hero="cta"]'), { opacity: 1, y: 0, stagger: 0.12, duration: 1 }, '-=0.8')
    .to(q('[data-hero="scroll"], [data-hero="hud"]'), { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.6')
}

// Saat di-scroll, konten hero bergerak naik & memudar
export function heroScrollOut(root) {
  if (prefersReducedMotion()) return
  gsap.to(root.querySelector('.hero__content'), {
    y: amp(-140), opacity: 0, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom 25%', scrub: true },
  })
}
