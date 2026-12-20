import { demoClass, enrollCta, onlineCourse } from '../../data/content'
import { Arrow, Button, Reveal } from './primitives'
import { RaysArt } from './SectionArt'

/** Compact "free demo class" note to sit beside a section's call to action. */
export function DemoNote({ tone = 'dark', className = '' }) {
  const light = tone === 'light'
  return (
    <div className={`max-w-md border-l-4 border-gold-bright py-1 pl-4 ${className}`}>
      <p className={`font-display text-xl leading-snug ${light ? 'text-gold-bright' : 'text-ink'}`}>{demoClass.title}</p>
      <p className={`mt-1 text-sm leading-relaxed ${light ? 'text-paper/80' : 'text-ink-soft'}`}>{demoClass.text}</p>
    </div>
  )
}

const chalkSums = [
  { text: '48 × 12 = 576', className: 'left-[3%] -rotate-3 max-xl:hidden' },
  { text: '25² = 625', className: 'left-[17%] rotate-2 max-2xl:hidden' },
  { text: '72 ÷ 8 = 9', className: 'right-[17%] -rotate-2 max-2xl:hidden' },
  { text: '36 × 25 = 900', className: 'right-[3%] rotate-3 max-xl:hidden' },
]

/** Announcement strip above the header: a slice of chalkboard with the offer as a gold ticket. */
export function DemoBar() {
  return (
    <a
      href={enrollCta.href}
      className="group relative isolate flex min-h-13 items-center justify-center gap-x-5 overflow-hidden bg-teal-deep px-4 py-2 text-paper focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-gold-bright"
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 font-hand text-2xl leading-none text-paper/25">
        {chalkSums.map((c) => (
          <span key={c.text} className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${c.className}`}>{c.text}</span>
        ))}
      </span>
      {/* ticket: the side notches are dots in the board colour */}
      <span className="relative shrink-0 -rotate-2 bg-gold-bright px-5 py-1 font-display text-[1.05rem] leading-snug font-medium text-ink transition-transform duration-300 group-hover:rotate-0 before:absolute before:top-1/2 before:-left-1.5 before:h-3 before:w-3 before:-translate-y-1/2 before:rounded-full before:bg-teal-deep after:absolute after:top-1/2 after:-right-1.5 after:h-3 after:w-3 after:-translate-y-1/2 after:rounded-full after:bg-teal-deep">
        {demoClass.title}
      </span>
      <span className="font-hand text-[1.45rem] leading-none max-md:hidden">{demoClass.text}</span>
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-bright text-gold-bright transition-colors group-hover:bg-gold-bright group-hover:text-ink">
        <Arrow className="h-3 w-3" />
      </span>
    </a>
  )
}

/** Full-width gold band announcing the free demo class. */
export function DemoBand() {
  return (
    <section aria-label={demoClass.title} className="relative isolate bg-gold-bright py-14 text-ink md:py-16">
      <RaysArt />
      <Reveal className="container-page flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em]">{onlineCourse}</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-light tracking-[-0.02em]">
            {demoClass.title}
          </h2>
          <p className="mt-3 font-hand text-[1.7rem] leading-tight">{demoClass.text}</p>
        </div>
        <Button href={enrollCta.href} className="shrink-0">{enrollCta.label}</Button>
      </Reveal>
    </section>
  )
}
