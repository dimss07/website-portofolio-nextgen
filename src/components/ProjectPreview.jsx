// Preview ilustrasi (SVG) untuk setiap project. Jika project.image diisi, gambar itu yang dipakai.
const SHAPES = {
  door: (g, b) => (
    <g fill="none" stroke={`url(#${g})`} strokeWidth="2">
      <rect x="110" y="25" width="100" height="140" rx="4" />
      <rect x="122" y="37" width="76" height="116" rx="2" strokeOpacity=".5" />
      <circle cx="190" cy="98" r="5" fill={b} stroke="none" />
      <path d="M232 70a40 40 0 0 1 0 56M246 56a62 62 0 0 1 0 84" strokeOpacity=".7" />
      <path d="M88 70a40 40 0 0 0 0 56M74 56a62 62 0 0 0 0 84" strokeOpacity=".7" />
    </g>
  ),
  network: (g, b) => (
    <g fill="none" stroke={`url(#${g})`} strokeWidth="1.6">
      <path d="M60 140 120 70 180 105 240 45 280 90M120 70 150 150 240 120 180 105" strokeOpacity=".8" />
      {[[60, 140], [120, 70], [180, 105], [240, 45], [280, 90], [150, 150], [240, 120]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#070a1a" />
      ))}
      <circle cx="240" cy="45" r="3" fill={b} stroke="none" />
      <path d="M30 175h260" strokeOpacity=".3" />
    </g>
  ),
  portfolio: (g, b) => (
    <g fill="none" stroke={`url(#${g})`} strokeWidth="1.5">
      <circle cx="160" cy="95" r="58" />
      <ellipse cx="160" cy="95" rx="58" ry="20" />
      <ellipse cx="160" cy="95" rx="20" ry="58" />
      <ellipse cx="160" cy="95" rx="100" ry="30" transform="rotate(-20 160 95)" strokeOpacity=".7" />
      <circle cx="160" cy="95" r="7" fill={b} stroke="none" />
    </g>
  ),
  class: (g, b) => (
    <g fill="none" stroke={`url(#${g})`} strokeWidth="1.8">
      <rect x="50" y="28" width="220" height="134" rx="8" />
      <path d="M50 52h220" />
      <rect x="66" y="68" width="90" height="12" rx="3" fill={b} fillOpacity=".5" stroke="none" />
      <path d="M66 96h130M66 112h110M66 128h90" strokeOpacity=".5" />
      <rect x="196" y="92" width="58" height="52" rx="4" strokeOpacity=".8" />
    </g>
  ),
}

export default function ProjectPreview({ project, large = false }) {
  if (project.image) return <img className="pv" src={project.image} alt={project.title} loading="lazy" />
  const [a, b] = project.accent
  const gid = `pv-${project.id}${large ? 'L' : ''}`
  return (
    <svg className="pv" viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${project.title} preview`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="#070a1a" />
      <g stroke="#ffffff" strokeOpacity=".06">
        {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="190" />)}
        {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} />)}
      </g>
      {SHAPES[project.preview]?.(gid, b)}
    </svg>
  )
}
