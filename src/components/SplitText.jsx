import { Fragment } from 'react'

// Memecah teks menjadi baris > kata > huruf agar bisa dianimasikan per-huruf dengan GSAP.
// Gunakan "\n" untuk baris baru. reveal = animasi otomatis saat masuk viewport.
export default function SplitText({ text, as: Tag = 'span', className = '', reveal = false, ...rest }) {
  return (
    <Tag
      className={className}
      aria-label={text.replace(/\n/g, ' ')}
      data-reveal={reveal ? 'chars' : undefined}
      {...rest}
    >
      {text.split('\n').map((line, li) => (
        <span className="line" key={li} aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <Fragment key={wi}>
              <span className="word">
                {Array.from(word).map((ch, ci) => (
                  <span className="char" key={ci}>{ch}</span>
                ))}
              </span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  )
}
