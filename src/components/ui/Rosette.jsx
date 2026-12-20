// Starburst seal shared by the "24 hours" price tag, the certificate badge and the trainer portrait.
const POINTS = 18
const star = Array.from({ length: POINTS * 2 }, (_, i) => {
  const r = i % 2 ? 86 : 98
  const a = (Math.PI * i) / POINTS - Math.PI / 2
  return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`
}).join(' ')

/** Font size on className scales whatever is set inside the seal. */
export default function Rosette({ className = '', label, children }) {
  return (
    <div
      className={`relative aspect-square select-none ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full animate-[spin_30s_linear_infinite] motion-reduce:animate-none"
        aria-hidden="true"
      >
        <polygon points={star} fill="var(--color-gold-bright)" />
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--color-ink)" strokeWidth="1.2" strokeDasharray="3 4" />
      </svg>
      <div className="absolute inset-0 grid place-content-center justify-items-center text-center leading-none text-ink" aria-hidden="true">
        {children}
      </div>
    </div>
  )
}
