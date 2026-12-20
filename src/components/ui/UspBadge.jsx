import Rosette from './Rosette'

/** Price-tag style seal for the academy's USP: "Learn Vedic Maths in 24 hours". */
export default function UspBadge({ className = '' }) {
  return (
    <Rosette className={className} label="Learn Vedic Maths in 24 hours">
      <span className="text-[0.55em] font-bold uppercase tracking-[0.14em]">Learn in</span>
      <span className="font-display text-[2.6em] font-normal tracking-[-0.04em]">24</span>
      <span className="text-[0.62em] font-bold uppercase tracking-[0.2em]">hours</span>
      <span className="mt-[0.35em] text-[0.7em] text-ink/80">★ ★ ★</span>
    </Rosette>
  )
}
