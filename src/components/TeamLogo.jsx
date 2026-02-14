function initials(name) {
  return name
    .split(/\s+/)
    .map(w => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()
}

export default function TeamLogo({ name, color = '#888', size = 48 }) {
  const i = initials(name)
  const s = size
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} aria-label={name}>
      <defs>
        <linearGradient id={`grad-${i}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#222" />
        </linearGradient>
      </defs>
      <circle cx={s/2} cy={s/2} r={s/2 - 2} fill={`url(#grad-${i})`} stroke="#111" />
      <text x="50%" y="55%" textAnchor="middle" fontSize={s*0.38} fontFamily="system-ui" fill="#fff" fontWeight="700">
        {i}
      </text>
    </svg>
  )
}
