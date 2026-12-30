import { certificateBadge } from '../../data/content'
import Icon from './Icon'
import Rosette from './Rosette'

export function Ribbons({ className }) {
  return (
    <svg viewBox="0 0 84 60" className={className} aria-hidden="true">
      <path d="M30 0 14 52l14-5 9 12L48 4z" fill="var(--color-teal)" />
      <path d="M54 0l16 52-14-5-9 12L36 4z" fill="var(--color-teal-deep)" />
    </svg>
  )
}

/** "Certificate Provided" tag: a miniature certificate with a ribboned seal. Used in the page and by the floating badge. */
export default function CertificateCard({ className = '' }) {
  return (
    <div className={`relative w-[13rem] -rotate-3 bg-[#fffcf3] p-1.5 text-ink shadow-[0_18px_36px_-14px_rgb(22_21_15/0.6)] ring-1 ring-gold transition-transform duration-500 hover:rotate-0 ${className}`}>
      <span className="block border border-gold outline outline-1 outline-offset-[-5px] outline-gold/40">
        <span className="block px-4 pt-4 pb-3.5">
          <span className="block w-[6.5rem] font-display text-[1.4rem] leading-[1.05]">{certificateBadge.title}</span>
          <span className="mt-2 block w-28 font-hand text-xl leading-none text-teal-deep">{certificateBadge.text}</span>
          <svg viewBox="0 0 90 18" className="mt-2 h-4 w-20 text-ink/60" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
            <path d="M2 12c8-14 12-12 9-2-2 7 8-12 12-8 3 3-5 10 1 9 7-1 8-9 12-7 3 2-2 7 3 6s7-5 11-4 5 4 10 2l27-1" />
          </svg>
        </span>
      </span>

      {/* seal with its ribbon tails, pinned over the corner */}
      <span className="absolute right-[-0.9rem] bottom-[-0.4rem] block w-[5.25rem]">
        <Ribbons className="absolute top-[56%] left-0 w-full" />
        <Rosette className="w-full -translate-y-3">
          <Icon name="cap" className="h-9 w-9" />
        </Rosette>
      </span>
    </div>
  )
}
