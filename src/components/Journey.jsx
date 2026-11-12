import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitText from './SplitText.jsx'
import { journey } from '../data/profile.js'
import { amp } from '../config.js'
import { prefersReducedMotion } from '../utils/device.js'

// Timeline horizontal: section di-pin, scroll vertikal menggerakkan track ke samping.
export default function Journey() {
  const root = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined // CSS: track bisa di-scroll horizontal manual
    const ctx = gsap.context(() => {
      const distance = () => Math.max(1, track.current.scrollWidth - window.innerWidth)

      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
        },
      })

      gsap.to('.journey__progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      })

      // Setiap item muncul ketika memasuki layar saat track bergeser (containerAnimation)
      gsap.utils.toArray('.jitem').forEach((item) => {
        gsap.from(item.querySelectorAll('[data-j]'), {
          y: amp(70), opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power4.out',
          scrollTrigger: { trigger: item, containerAnimation: tween, start: 'left 88%', toggleActions: 'play none none reverse' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" className="journey" ref={root}>
      <div className="journey__bar"><span className="journey__progress" /></div>
      <div className="journey__track" ref={track}>
        <div className="jintro">
          <p className="shead__label mono"><span>04</span> / JOURNEY</p>
          <SplitText as="h2" className="h2 journey__title" text="PERJALANAN SAYA" reveal />
          <p className="mono jintro__hint">TETAP GESER</p>
        </div>
        {journey.map((item) => (
          <article className="jitem" key={item.year}>
            <span className="jitem__year" data-j>{item.year}</span>
            <span className="jitem__node" data-j />
            <div className="jitem__card glass" data-j>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
