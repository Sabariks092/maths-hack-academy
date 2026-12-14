// Price-tag style starburst seal for the academy's USP: "Learn Vedic Maths in 24 hours".
const POINTS = 18
const star = Array.from({ length: POINTS * 2 }, (_, i) => {
  const r = i % 2 ? 86 : 98
  const a = (Math.PI * i) / POINTS - Math.PI / 2
  return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`
}).join(' ')

export default function UspBadge({ className = '', tone = 'gold' }) {
  const fill = tone === 'gold' ? 'var(--color-gold-bright)' : 'var(--color-paper)'
  return (
    <div className={`relative aspect-square select-none ${className}`} role="img" aria-label="Learn Vedic Maths in 24 hours">
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none"
        aria-hidden="true"
      >
        <polygon points={star} fill={fill} />
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--color-ink)" strokeWidth="1.2" strokeDasharray="3 4" />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center leading-none text-ink" aria-hidden="true">
        <span className="text-[0.55em] font-bold uppercase tracking-[0.14em]">Learn in</span>
        <span className="font-display text-[2.6em] font-normal tracking-[-0.04em]">24</span>
        <span className="text-[0.62em] font-bold uppercase tracking-[0.2em]">hours</span>
        <span className="mt-[0.35em] text-[0.7em] text-ink/80">★ ★ ★</span>
      </div>
    </div>
  )
}
