import SplitText from './SplitText.jsx'

export default function SectionHead({ index, label, title }) {
  return (
    <header className="shead">
      <p className="shead__label mono" data-reveal="up">
        <span>{index}</span> / {label}
      </p>
      <SplitText as="h2" className="h2" text={title} reveal />
    </header>
  )
}
