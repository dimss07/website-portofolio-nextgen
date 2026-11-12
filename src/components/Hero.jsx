import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitText from './SplitText.jsx'
import MagneticButton from './MagneticButton.jsx'
import { profile } from '../data/profile.js'
import { prepareHero, playHeroIntro, heroScrollOut } from '../animations/heroAnimations.js'
import { travelTo } from '../animations/scrollAnimations.js'

export default function Hero({ ready }) {
  const root = useRef(null)

  // Sembunyikan elemen sebelum paint pertama, lalu mainkan intro setelah loading selesai
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      prepareHero(root.current)
      heroScrollOut(root.current)
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return undefined
    const ctx = gsap.context(() => { playHeroIntro(root.current) }, root)
    return () => ctx.revert()
  }, [ready])

  const to = (e, target) => {
    e.preventDefault()
    travelTo(target)
  }

  return (
    <section id="home" className="hero" ref={root}>
      <div className="hud hud--tl mono" data-hero="hud">SYS.ONLINE<br />BUILD {profile.year}</div>
      <div className="hud hud--tr mono" data-hero="hud">{profile.location.toUpperCase()}<br />GMT+7</div>

      <div className="hero__content">
        <p className="hero__eyebrow mono" data-hero="eyebrow">HELLO, I&apos;M</p>
        <SplitText as="h1" className="hero__name" text={profile.name} />
        <span className="hero__line" />
        <p className="hero__role mono" data-hero="role">{profile.headline}</p>
        <div className="hero__cta">
          <MagneticButton href="#about" data-hero="cta" onClick={(e) => to(e, '#about')}>
            EXPLORE MY PORTOFOLIO
          </MagneticButton>
          <MagneticButton variant="ghost" href="#projects" data-hero="cta" onClick={(e) => to(e, '#projects')}>
            VIEW PROJECTS
          </MagneticButton>
        </div>
      </div>

      <a href="#about" className="hero__scroll mono" data-hero="scroll" onClick={(e) => to(e, '#about')}>
        SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
