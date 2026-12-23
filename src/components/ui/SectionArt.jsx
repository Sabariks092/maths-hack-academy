// Faint drawings behind the sections, all taken from a maths desk: protractor, chalk, cubes, globe, compass.
// The section needs `relative isolate`; the art clips itself, so sticky children keep working.
function Layer({ className = '', children }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none ${className}`}>
      {children}
    </div>
  )
}

const polar = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180
  return [(cx - r * Math.cos(a)).toFixed(1), (cy - r * Math.sin(a)).toFixed(1)]
}

/** Benefits: a large protractor rising from the bottom edge, with squared dots in the far corner. */
export function ProtractorArt() {
  return (
    <Layer>
      <div className="absolute -top-10 -right-10 h-80 w-96 bg-[radial-gradient(circle,rgb(22_21_15/0.2)_1.5px,transparent_2px)] bg-[length:24px_24px] [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]" />
      <svg viewBox="0 0 900 460" className="absolute -bottom-px -left-72 w-[56rem] text-gold/35 max-lg:-left-52 max-lg:w-[26rem] max-lg:text-gold/25" fill="none" stroke="currentColor" strokeWidth="1.5">
        {[430, 345, 190].map((r) => (
          <path key={r} d={`M${450 - r} 455a${r} ${r} 0 0 1 ${2 * r} 0`} />
        ))}
        {Array.from({ length: 37 }, (_, i) => {
          const [x1, y1] = polar(450, 455, 430, i * 5)
          const [x2, y2] = polar(450, 455, i % 3 ? 415 : 400, i * 5)
          return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} />
        })}
        {[30, 60, 90, 120, 150].map((d) => {
          const [x, y] = polar(450, 455, 372, d)
          const [lx, ly] = polar(450, 455, 345, d)
          return (
            <g key={d}>
              <path d={`M450 455L${lx} ${ly}`} strokeDasharray="4 8" />
              <text x={x} y={y} dy="6" textAnchor="middle" fontSize="18" className="font-display" fill="currentColor" stroke="none">{d}</text>
            </g>
          )
        })}
      </svg>
    </Layer>
  )
}

const chalk = [
  { text: '25² = 625', className: 'top-[7%] left-[52%] -rotate-6 text-5xl max-lg:hidden' },
  { text: '36 × 25 = 900', className: 'top-[44%] -left-6 -rotate-12 text-6xl max-lg:hidden' },
  { text: '99 × 97 = 9603', className: 'right-[1%] bottom-[5%] rotate-6 text-5xl max-lg:hidden' },
  { text: '48 × 12 = 576', className: 'bottom-[2%] left-[34%] -rotate-3 text-5xl' },
]

/** Who can learn: a wiped classroom board with half-erased chalk working. */
export function ChalkArt() {
  return (
    <Layer className="text-paper/[0.13]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_38%_26%_at_18%_22%,rgb(255_255_255/0.09),transparent),radial-gradient(ellipse_34%_30%_at_86%_70%,rgb(255_255_255/0.08),transparent),radial-gradient(ellipse_60%_30%_at_50%_110%,rgb(11_60_54/0.35),transparent)]" />
      {chalk.map((c) => (
        <span key={c.text} className={`absolute font-hand whitespace-nowrap ${c.className}`}>{c.text}</span>
      ))}
      <svg viewBox="0 0 300 260" className="absolute top-[12%] -right-16 w-80 max-lg:hidden" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M30 230 262 226 44 34zM32 208l20-1 1 21" />
        <circle cx="104" cy="172" r="51" strokeDasharray="7 9" />
      </svg>
    </Layer>
  )
}

/** Flat rays, for the two gold sections. Give the centre as a CSS position. */
export function RaysArt({ at = '88% 130%', className = 'opacity-[0.13]' }) {
  return (
    <Layer>
      <div
        className={`absolute inset-0 ${className}`}
        style={{ backgroundImage: `repeating-conic-gradient(from 0deg at ${at}, #fffcf3 0deg 5deg, transparent 5deg 10deg)` }}
      />
    </Layer>
  )
}

/** What makes us unique: the logo's cube repeated as a tiled floor, fading in from two corners. */
export function CubesArt() {
  return (
    <Layer>
      <svg className="absolute inset-0 h-full w-full text-gold/40 [mask-image:radial-gradient(ellipse_42%_46%_at_100%_0%,black,transparent),radial-gradient(ellipse_40%_46%_at_0%_100%,black,transparent)]">
        <pattern id="cube-floor" width="60" height="103.9" patternUnits="userSpaceOnUse">
          <path
            d="M0 17.3 30 0l30 17.3V52L30 69.3 0 52zM0 17.3l30 17.3 30-17.3M30 34.6v69.3M0 86.6l30-17.3 30 17.3M0 86.6v17.3M60 86.6v17.3M0 0v17.3M60 0v17.3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#cube-floor)" />
      </svg>
    </Layer>
  )
}

/** Around the world: a line-drawn globe turning out of the corner. */
export function GlobeArt() {
  return (
    <Layer>
      <svg viewBox="-205 -205 410 410" className="absolute -top-48 -right-80 w-[46rem] rotate-[18deg] text-teal/20 max-md:-top-40 max-md:-right-52 max-md:w-[26rem]" fill="none" stroke="currentColor" strokeWidth="1">
        <circle r="200" strokeWidth="1.5" />
        {[40, 95, 145, 180].map((rx) => (
          <ellipse key={rx} rx={rx} ry="200" />
        ))}
        <path d="M0-200v400" />
        {[-150, -100, -50, 0, 50, 100, 150].map((y) => {
          const x = Math.sqrt(200 ** 2 - y ** 2).toFixed(1)
          return <path key={y} d={`M-${x} ${y}h${2 * x}`} />
        })}
      </svg>
      <div className="absolute -bottom-10 -left-10 h-80 w-96 bg-[radial-gradient(circle,rgb(31_138_126/0.32)_1.5px,transparent_2px)] bg-[length:24px_24px] [mask-image:radial-gradient(circle_at_bottom_left,black,transparent_70%)]" />
    </Layer>
  )
}

/** Trainer: compass construction (two circles and their bisector) over the squared paper. */
export function CompassArt() {
  return (
    <Layer>
      <svg viewBox="0 0 800 600" className="absolute -top-24 -right-48 w-[58rem] text-teal/30 max-lg:-right-80 max-lg:w-[30rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="300" cy="300" r="210" />
        <circle cx="510" cy="300" r="210" />
        <path d="M405 60v480M60 300h690" strokeDasharray="6 9" />
        <path d="M300 300 405 118l105 182" />
      </svg>
    </Layer>
  )
}

/** Feedback: oversized quotation marks framing the section. */
export function QuotesArt() {
  return (
    <Layer className="font-display leading-none text-gold/[0.14]">
      <span className="absolute -top-8 left-[2%] text-[16rem] lg:text-[30rem]">“</span>
      <span className="absolute right-[2%] -bottom-40 text-[16rem] lg:-bottom-80 lg:text-[30rem]">”</span>
    </Layer>
  )
}

const digits = ['965382 999999 144 576 625', '262144 64 704969 89 1024 48', '3025 7225 965381 034618 81', '576 144 9025 5625 2025 900', '12 48 8464 999999 965382 36', '1225 4225 89 704969 64 225']

/** 5-second challenge: a wall of digits that clears behind the sum. */
export function DigitsArt() {
  return (
    <Layer className="text-paper/[0.06] [mask-image:linear-gradient(to_right,black,transparent_45%,transparent_60%,black)]">
      <div className="absolute -inset-x-20 -top-6 -rotate-3 font-display text-[5rem] leading-[1.35] tracking-[0.08em] whitespace-nowrap lg:text-[8rem]">
        {[...digits, ...digits].map((row, i) => (
          <p key={i} style={{ marginLeft: `${-(i % 3) * 5}rem` }}>{row} {row}</p>
        ))}
      </div>
    </Layer>
  )
}

// digit positions for the crosswise diagram: top row, bottom row
const xs = [60, 200, 340]

/** What is Vedic Maths: a warm glow behind the picture and a faint "vertically and crosswise" diagram. */
export function SutraArt() {
  return (
    <Layer>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_55%_at_78%_32%,rgb(226_178_60/0.16),transparent_70%)]" />
      <svg viewBox="0 0 400 300" className="absolute -top-24 -right-24 w-[24rem] rotate-12 text-gold/25 max-lg:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {xs.map((x) => (
          <path key={x} d={`M${x} 70V230`} />
        ))}
        {xs.slice(0, -1).map((x, i) => (
          <path key={x} d={`M${x} 70L${xs[i + 1]} 230M${xs[i + 1]} 70L${x} 230`} strokeDasharray="6 8" />
        ))}
        {xs.flatMap((x) => [70, 230].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill="var(--color-paper, #f6efe1)" />))}
      </svg>
    </Layer>
  )
}
