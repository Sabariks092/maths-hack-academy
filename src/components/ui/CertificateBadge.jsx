import { useEffect, useState } from 'react'
import { certificateBadge } from '../../data/content'
import CertificateCard, { Ribbons } from './CertificateCard'
import Icon from './Icon'
import Rosette from './Rosette'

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
        className="hidden md:block"
      >
        <CertificateCard />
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
