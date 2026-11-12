import SplitText from './SplitText.jsx'
import MagneticButton from './MagneticButton.jsx'
import { profile } from '../data/profile.js'

const strip = (url) => url.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '')

export default function Contact() {
  const items = [
    ['EMAIL', profile.links.email],
    ['GITHUB', profile.links.github],
    ['INSTAGRAM', profile.links.instagram],
    ['LINKEDIN', profile.links.linkedin],
  ]

  return (
    <section id="contact" className="section contact" data-transition>
      <div className="contact__glow" aria-hidden="true" />
      <div className="section__inner">
        <p className="shead__label mono" data-reveal="up"><span>06</span> / KONTAK</p>
        <SplitText as="h2" className="contact__title" text={'AYO\' BUAT\nWEBSITE\nBERSAMA.'} reveal />

        <ul className="contact__links" data-reveal="stagger">
          {items.map(([label, url]) => (
            <li key={label}>
              <a href={url} target={label === 'EMAIL' ? undefined : '_blank'} rel="noreferrer" data-cursor="OPEN">
                <span className="mono">{label}</span>
                <span className="contact__url">{strip(url)}</span>
                <span className="contact__arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div data-reveal="up">
          <MagneticButton href={profile.links.email} strength={0.45} className="btn--xl">
            START A CONVERSATION →
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
