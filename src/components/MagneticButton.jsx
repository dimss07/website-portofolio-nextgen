import { useMagnetic } from '../animations/magnetic.js'

// Tombol/link dengan efek magnetic. as="a" (default) atau as="button".
export default function MagneticButton({ as: Tag = 'a', variant = 'primary', strength = 0.35, className = '', children, ...rest }) {
  const ref = useMagnetic(strength)
  return (
    <Tag ref={ref} className={`btn btn--${variant} ${className}`} data-magnetic {...rest}>
      <span className="btn__label">{children}</span>
    </Tag>
  )
}
