import { demoClass, heroFacts, enrollCta, onlineCourse } from '../../data/content'
import { Arrow, Brush, Button } from '../ui/primitives'
import UspBadge from '../ui/UspBadge'
import CrosswiseSlip from './CrosswiseSlip'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* background: soft glows and a fading squared-paper grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgb(226_178_60/0.2),transparent_65%)]" />
        <div className="absolute -bottom-48 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(31_138_126/0.12),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(22_21_15/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(22_21_15/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,black,transparent_75%)]" />
      </div>

      <div className="container-page grid items-center gap-14 pt-10 pb-14 md:pt-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
        <div>
          <p className="animate-fade-up inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-gold/30 bg-[#fffcf3]/80 py-2 pr-4 pl-2 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-ink-soft sm:tracking-[0.2em] shadow-[0_8px_24px_-16px_rgb(200_145_42/0.6)] backdrop-blur-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-2.5 py-1 text-[0.6rem] text-gold-bright">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
              </span>
              Enrolling
            </span>
            {onlineCourse}
            <span className="hidden text-gold sm:inline">·</span>
            <span className="hidden sm:inline">Grade 4 &amp; above</span>
          </p>

          <h1 className="mt-8 font-display text-[clamp(2.7rem,6.6vw,6.5rem)] leading-[0.98] font-light tracking-[-0.025em] text-balance">
            <span className="bg-gradient-to-br from-ink via-ink to-ink-soft bg-clip-text text-transparent">
              Faster calculations,
            </span>{' '}
            <span className="relative inline-block whitespace-nowrap">
              <Brush className="animate-brush absolute -inset-x-3 top-[18%] -z-0 h-[78%] w-[calc(100%+1.5rem)] origin-left" />
              <em className="relative font-normal italic">bigger dreams.</em>
            </span>
          </h1>

          <p className="mt-8 max-w-[36rem] text-[1.125rem] leading-relaxed text-ink-soft">
            Learn special mathematical techniques to solve calculations{' '}
            <span className="font-semibold text-ink">faster, easier and smarter</span> — a smarter way to calculate, and
            the smart way to success.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href={enrollCta.href}>{enrollCta.label}</Button>
            <a href="#why" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-gold">See the benefits</span>
              <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* one composed picture: blocks in the arch, worked sum pinned to its corner */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative ml-auto flex aspect-[4/5] w-[86%] flex-col items-center justify-center rounded-t-full border border-ink/10 bg-[#f6e3b4] sm:w-[64%] 2xl:w-[60%]">
            <img
              src="/assets/hero-number-blocks.svg"
              alt="Isometric number blocks stacked like steps, in the Math Hacks gold, ink and teal palette"
              width="560"
              height="500"
              className="animate-float -mt-[4%] w-[94%] sm:mr-[2%] sm:w-[84%] sm:self-end"
              fetchPriority="high"
            />
            <span className="absolute right-[9%] bottom-[7%] hidden -rotate-3 font-hand text-2xl text-teal-deep sm:block xl:text-[1.8rem]">
              72 ÷ 8 = 9
            </span>
            <div className="absolute top-[1%] -right-1 w-24 rotate-12 drop-shadow-[0_12px_18px_rgb(200_145_42/0.35)] sm:-right-4 sm:w-28 xl:w-32">
              <UspBadge className="w-full text-[10px] sm:text-[11.5px] xl:text-[13px]" />
            </div>
          </div>

          <div className="relative -mt-28 w-fit origin-bottom-left sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:scale-[0.85] lg:scale-[0.7] xl:scale-[0.85] 2xl:left-[5%] 2xl:scale-100">
            <CrosswiseSlip />
          </div>

          <p className="absolute top-[5%] left-0 hidden 2xl:left-[5%] w-[32%] -rotate-3 font-hand text-xl leading-tight text-ink-soft sm:block xl:text-2xl">
            one line, no long multiplication
            <svg viewBox="0 0 40 44" className="mt-1 ml-8 h-9 w-8 text-gold" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3c16 5 22 18 17 36M16 31l9 9 7-11" />
            </svg>
          </p>
        </div>

        {/* key facts and the demo class, one strip closing the hero */}
        <div className="grid border border-ink/10 bg-[#fffcf3] shadow-[0_20px_50px_-30px_rgb(22_21_15/0.35)] lg:col-span-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <dl className="grid grid-cols-3">
            {heroFacts.map((fact, i) => (
              <div key={fact.label} className={`relative flex flex-col justify-between px-3 py-5 sm:px-8 sm:py-6 lg:px-6 xl:px-8 ${i ? 'border-l border-ink/10' : ''}`}>
                <span className="absolute top-0 left-3 h-0.5 w-8 bg-gold-bright sm:left-8 lg:left-6 xl:left-8" />
                <dt className="text-[0.65rem] font-semibold tracking-[0.1em] text-muted uppercase sm:text-xs sm:tracking-[0.16em]">{fact.label}</dt>
                <dd className="mt-1.5 font-display text-[1.15rem] whitespace-nowrap sm:text-[1.75rem] sm:leading-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a href={enrollCta.href} className="group flex items-center justify-between gap-6 bg-gold-bright px-5 py-5 transition-colors hover:bg-gold-soft sm:px-8">
            <span>
              <span className="block font-display text-2xl leading-tight">{demoClass.title}</span>
              <span className="mt-1 block text-[0.95rem] leading-snug">{demoClass.text}</span>
            </span>
            <Arrow className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
