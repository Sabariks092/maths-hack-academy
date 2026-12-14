import { heroFacts, enrollCta } from '../../data/content'
import { Arrow, Brush, Button } from '../ui/primitives'
import UspBadge from '../ui/UspBadge'
import CrosswiseSlip from './CrosswiseSlip'

// Faint maths symbols drifting in the background (desktop only).
const symbols = [
  { char: '×', className: 'top-[14%] left-[46%] text-4xl', delay: '0s' },
  { char: '÷', className: 'top-[62%] left-[3%] text-3xl', delay: '-3s' },
  { char: '√', className: 'bottom-[10%] left-[40%] text-4xl', delay: '-6s' },
  { char: 'π', className: 'top-[8%] left-[4%] text-3xl', delay: '-9s' },
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* ---- Background: soft glows, fading grid, oversized logo cube ---- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgb(226_178_60/0.28),transparent_65%)]" />
        <div className="absolute -bottom-48 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(31_138_126/0.14),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(22_21_15/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(22_21_15/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent_75%)]" />
        <svg viewBox="0 0 100 112" className="absolute -top-24 -right-40 hidden h-[44rem] text-ink/[0.045] lg:block">
          <path d="M50 4 95 30v52l-45 26L5 82V30zM5 30l45 26 45-26M50 56v52" fill="none" stroke="currentColor" strokeWidth=".6" />
        </svg>
        {symbols.map((s) => (
          <span
            key={s.char}
            className={`animate-drift absolute hidden font-display text-ink/[0.08] lg:block ${s.className}`}
            style={{ animationDelay: s.delay }}
          >
            {s.char}
          </span>
        ))}
      </div>

      <div className="container-page relative grid gap-14 pt-10 pb-20 md:pt-16 lg:grid-cols-12 lg:gap-6 lg:pt-20 lg:pb-36">
        <div className="lg:col-span-7">
          <p className="animate-fade-up inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-gold/30 bg-[#fffcf3]/80 py-2 pr-4 pl-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink-soft shadow-[0_8px_24px_-16px_rgb(200_145_42/0.6)] backdrop-blur-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-2.5 py-1 text-[0.6rem] text-gold-bright">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
              </span>
              Enrolling
            </span>
            Vedic Maths
            <span className="hidden text-gold sm:inline">·</span>
            <span className="hidden sm:inline">Grade 4 &amp; above</span>
          </p>

          <h1 className="mt-8 font-display text-[clamp(2.7rem,6.6vw,5.9rem)] leading-[0.98] font-light tracking-[-0.025em] text-balance">
            <span className="bg-gradient-to-br from-ink via-ink to-ink-soft bg-clip-text text-transparent">
              Faster calculations,
            </span>{' '}
            <span className="relative inline-block whitespace-nowrap">
              <Brush className="animate-brush absolute -inset-x-3 top-[18%] -z-0 h-[78%] w-[calc(100%+1.5rem)] origin-left" />
              <em className="relative font-normal italic">bigger dreams.</em>
            </span>
          </h1>

          <p className="mt-9 max-w-[34rem] text-[1.075rem] leading-relaxed text-ink-soft">
            Learn special mathematical techniques to solve calculations{' '}
            <span className="font-semibold text-ink">faster, easier and smarter</span> — a smarter way to calculate, and
            the smart way to success.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href={enrollCta.href}>{enrollCta.label}</Button>
            <a href="#method" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-gold">What is Vedic Maths?</span>
              <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 border border-ink/10 bg-[#fffcf3]/70 shadow-[0_20px_50px_-30px_rgb(22_21_15/0.35)] backdrop-blur-sm">
            {heroFacts.map((fact, i) => (
              <div key={fact.label} className={`relative px-4 py-5 sm:px-6 ${i ? 'border-l border-ink/10' : ''}`}>
                <span className="absolute top-0 left-4 h-0.5 w-8 bg-gradient-to-r from-gold to-gold-bright sm:left-6" />
                <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted">{fact.label}</dt>
                <dd className="mt-1.5 font-display text-xl font-normal sm:text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:-mt-4 lg:ml-8 lg:max-w-none">
            {/* halo behind the blocks */}
            <div
              aria-hidden="true"
              className="absolute top-[8%] left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fffcf3_0%,rgb(241_217_160/0.55)_45%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-[12%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full border border-dashed border-gold/40"
            />
            <span className="absolute top-2 left-0 z-10 font-hand text-2xl text-teal -rotate-6 sm:text-[1.7rem]">
              72 ÷ 8 = 9
            </span>
            <img
              src="/assets/hero-number-blocks.svg"
              alt="Isometric number blocks stacked like steps, in the Math Hacks gold, ink and teal palette"
              width="560"
              height="500"
              className="animate-float relative w-full drop-shadow-[0_30px_30px_rgb(22_21_15/0.12)]"
              fetchPriority="high"
            />
            {/* USP seal in the free top-right corner of the visual */}
            <div className="absolute -top-4 right-0 z-10 w-24 rotate-12 drop-shadow-[0_12px_18px_rgb(200_145_42/0.35)] sm:-top-6 sm:w-32 lg:-top-10 lg:-right-6 lg:w-36">
              <UspBadge className="w-full text-[10px] sm:text-[13px] lg:text-[14px]" />
            </div>
          </div>
          <div className="relative -mt-16 flex justify-center sm:-mt-24 lg:absolute lg:-bottom-24 lg:-left-28 lg:mt-0 lg:block">
            <CrosswiseSlip />
          </div>
          <p className="mt-6 text-center font-hand text-xl text-muted lg:absolute lg:-bottom-24 lg:left-52 lg:mt-0 lg:text-left">
            ← one line, no long multiplication
          </p>
        </div>
      </div>
    </section>
  )
}
