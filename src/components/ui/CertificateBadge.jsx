import { useEffect, useState } from 'react'
import { certificateBadge } from '../../data/content'
import Icon from './Icon'
import Rosette from './Rosette'

function Ribbons({ className }) {
  return (
    <svg viewBox="0 0 84 60" className={className} aria-hidden="true">
      <path d="M30 0 14 52l14-5 9 12L48 4z" fill="var(--color-teal)" />
      <path d="M54 0l16 52-14-5-9 12L36 4z" fill="var(--color-teal-deep)" />
    </svg>
  )
}

/**
 * Floating bottom-left badge drawn as a miniature certificate with a ribboned seal.
 * Phones get the seal alone; the certificate grows with the free margin beside the page.
 * Steps aside at the footer, and over the hero where there is no free margin for it.
 */
export default function CertificateBadge() {
  const [closed, setClosed] = useState(false)
  const [atFooter, setAtFooter] = useState(false)
  const [atHero, setAtHero] = useState(true)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target.id === 'top' ? setAtHero : setAtFooter)(e.isIntersecting)
    })
    for (const node of document.querySelectorAll('#top, footer')) observer.observe(node)
    return () => observer.disconnect()
  }, [])

  if (closed) return null

  return (
    <aside
      aria-label="Course certificate"
      className={`fixed bottom-3 left-3 z-40 origin-bottom-left text-ink transition-[opacity,translate,visibility] duration-300 md:bottom-6 md:left-4 md:w-[13rem] md:scale-[0.68] min-[126rem]:scale-100 ${
        atFooter
          ? 'invisible translate-y-4 opacity-0'
          : atHero
            ? 'max-[115rem]:invisible max-[115rem]:translate-y-4 max-[115rem]:opacity-0'
            : ''
      }`}
    >
      <a href="#course" aria-label={`${certificateBadge.title}. ${certificateBadge.text}`} className="relative block w-14 pb-3 md:hidden">
        <Ribbons className="absolute top-[48%] left-[15%] w-[70%]" />
        <Rosette className="w-full drop-shadow-[0_6px_10px_rgb(22_21_15/0.35)]">
          <Icon name="certificate" className="h-6 w-6" />
        </Rosette>
      </a>
      <a
        href="#course"
        className="hidden -rotate-3 bg-[#fffcf3] p-1.5 shadow-[0_18px_36px_-14px_rgb(22_21_15/0.6)] ring-1 ring-gold transition-transform duration-500 hover:rotate-0 md:block"
      >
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
      </a>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Hide certificate badge"
        className="group absolute -top-4 -right-6 grid h-9 w-9 place-items-center md:-top-5 md:-right-5 md:h-11 md:w-11"
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-ink md:h-7 md:w-7 text-paper transition-colors group-hover:bg-gold-bright group-hover:text-ink">
          <svg viewBox="0 0 16 16" className="h-2 w-2 md:h-2.5 md:w-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" />
          </svg>
        </span>
      </button>
    </aside>
  )
}
