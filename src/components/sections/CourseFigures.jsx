// Drawings on top of the three "What makes us unique" cards. Each one shows the claim it sits above.

/** Ten seats: five filled, five open. A batch is 5 to 10 students. */
export function BatchFigure() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const x = 48 + (i % 5) * 56
        const y = i < 5 ? 48 : 124
        return (
          <g
            key={i}
            fill={i < 5 ? 'var(--color-ink)' : 'none'}
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeDasharray={i < 5 ? undefined : '4 4'}
          >
            <circle cx={x} cy={y - 12} r="12" />
            <path d={`M${x - 20} ${y + 28}c0-32 40-32 40 0z`} />
          </g>
        )
      })}
    </svg>
  )
}

/** A dial with one tick for each of the 24 hours. */
export function HoursFigure() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <circle cx="160" cy="90" r="76" fill="#fffcf3" stroke="var(--color-teal-deep)" strokeWidth="3" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={i % 6 ? 'M160 22v8' : 'M160 22v15'}
          stroke="var(--color-teal-deep)"
          strokeWidth={i % 6 ? 2 : 4}
          transform={`rotate(${i * 15} 160 90)`}
        />
      ))}
      <text x="160" y="104" textAnchor="middle" fontSize="60" letterSpacing="-2" className="font-display" fill="var(--color-ink)">24</text>
      <text x="160" y="127" textAnchor="middle" fontSize="22" className="font-hand" fill="var(--color-teal-deep)">hours</text>
      <g fill="none" stroke="var(--color-teal-deep)" strokeWidth="3" strokeLinecap="round">
        <path d="M54 62c-12 18-12 40 0 58M266 62c12 18 12 40 0 58" />
        <path d="M36 50c-18 26-18 56 0 82M284 50c18 26 18 56 0 82" opacity=".4" />
      </g>
    </svg>
  )
}

const levels = [
  { name: 'Basic', h: 44, fill: '#fffcf3', ink: 'var(--color-ink)' },
  { name: 'Intermediate', h: 82, fill: 'var(--color-teal)', ink: '#fff' },
  { name: 'Advanced', h: 120, fill: 'var(--color-teal-deep)', ink: '#fff' },
]

/** The three levels as a staircase, all inside one price. */
export function LevelsFigure() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax meet" className="block h-full w-full" aria-hidden="true">
      {levels.map((l, i) => (
        <g key={l.name}>
          <rect x={22 + i * 94} y={180 - l.h} width="94" height={l.h} fill={l.fill} />
          <text x={69 + i * 94} y={180 - l.h + 27} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={l.ink}>{l.name}</text>
        </g>
      ))}
      <path d="M40 112C80 104 112 74 136 70s44-26 62-40" fill="none" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 8" />
      <path d="M258 60V14l34 11-34 12" fill="var(--color-ink)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
