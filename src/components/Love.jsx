import SplitText from './SplitText.jsx'
import MagneticButton from './MagneticButton.jsx'
import { love } from '../data/love.js'

const HEARTS = [
  { l: '8%', d: '0s', s: 16, t: '9s' },
  { l: '22%', d: '2.5s', s: 11, t: '11s' },
  { l: '41%', d: '5s', s: 14, t: '10s' },
  { l: '63%', d: '1.2s', s: 18, t: '12s' },
  { l: '79%', d: '3.8s', s: 12, t: '9.5s' },
  { l: '92%', d: '6.5s', s: 15, t: '11s' },
]

const daysTogether = (since) => {
  if (!since) return null
  const start = new Date(`${since}T00:00:00`)
  if (Number.isNaN(start.getTime())) return null
  return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000))
}

export default function Love() {
  if (!love.enabled) return null
  const days = daysTogether(love.since)
  const host = love.url.replace(/^https?:\/\//, '')

  return (
    <section id="love" className="section love" data-transition>
      <div className="love__glow" aria-hidden="true" />
      <div className="love__hearts" aria-hidden="true">
        {HEARTS.map((h, i) => (
          <span key={i} style={{ left: h.l, animationDelay: h.d, animationDuration: h.t, fontSize: h.s }}>♥</span>
        ))}
      </div>

      <div className="section__inner">
        <p className="shead__label mono love__label" data-reveal="up"><span>♥</span> / {love.label}</p>
        <SplitText as="h2" className="h2 love__title" text={'KARYA MAYA,\nKEREN.'} reveal />

        <div className="love__grid">
          <div className="love__text">
            <p className="love__to mono" data-reveal="up">UNTUK {love.name.toUpperCase()} ♥</p>
            <p className="love__msg" data-reveal="up">{love.message}</p>
            {days !== null && (
              <p className="love__days mono" data-reveal="up">
                <b>{days.toLocaleString('id-ID')}</b> hari bersamamu
              </p>
            )}
            <p className="love__sign" data-reveal="up">{love.signature}</p>
            <div data-reveal="up">
              <MagneticButton href={love.url} target="_blank" rel="noreferrer" className="love__btn">
                BUKA {love.siteName.toUpperCase()} ♥
              </MagneticButton>
            </div>
          </div>

          <div className="love__frame" data-reveal="up">
            <div className="love__bar">
              <span /><span /><span />
              <em className="mono">{host}</em>
            </div>
            <div className="love__body">
              <iframe
                src={love.url}
                title={`Preview ${love.siteName}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
            <p className="love__hint mono">WEBSITE MY FAVORITE PERSON</p>
          </div>
        </div>
      </div>
    </section>
  )
}
