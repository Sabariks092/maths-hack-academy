import { useEffect, useState } from 'react'
import { challenges, painPoints, enrollCta } from '../../data/content'
import { DemoNote } from '../ui/Demo'
import Icon from '../ui/Icon'
import { Button, Reveal, SectionHeading } from '../ui/primitives'
import { DigitsArt } from '../ui/SectionArt'

const SECONDS = 5
const RING = 2 * Math.PI * 52
const stepTitle = 'font-display text-[1.9rem] leading-tight font-light text-balance'

/** Draws ∛ itself: the display font has no such glyph and the fallback collides with the digits. */
function Sum({ text }) {
  if (!text.startsWith('∛')) return text
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">cube root of {text.slice(1)}</span>
      <span aria-hidden="true">
        <svg viewBox="0 0 60 100" className="mr-[0.06em] inline-block h-[0.95em] w-[0.57em] align-[-0.16em]" fill="none" stroke="currentColor" strokeWidth="6">
          <path d="M2 58h11l14 36L46 6h14" />
          <path d="M6 10h16L13 23c15-2 13 19-8 14" strokeWidth="5" />
        </svg>
        {text.slice(1)}
      </span>
    </span>
  )
}

/**
 * The poster's argument in four beats: try the sum in 5 seconds, it's not possible
 * the normal way, does your child struggle with…, then the solution is Vedic Maths.
 */
export default function Challenge() {
  const [active, setActive] = useState(challenges[0].id)
  const [left, setLeft] = useState(null) // null = not started, then 5 … 0
  const challenge = challenges.find((c) => c.id === active)
  const phase = left === null ? 'idle' : left === 0 ? 'done' : 'running'

  useEffect(() => {
    if (!left) return
    const id = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [left])

  const pick = (id) => {
    setActive(id)
    setLeft(null)
  }
  const start = () => setLeft(SECONDS)

  return (
    <section id="challenge" className="relative isolate overflow-hidden bg-ink py-24 text-paper md:py-32">
      <DigitsArt />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(226_178_60/0.16),transparent_65%)]" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="08"
            label="The 5-second challenge"
            tone="light"
            title={
              <>
                Can your child solve this sum in <em>5 seconds?</em>
              </>
            }
          />
        </div>

        <Reveal variant="zoom" delay={150} className="lg:col-span-7">
          <div className="border border-paper/15 bg-paper/[0.04] p-6 backdrop-blur-sm sm:p-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pick a challenge">
              {challenges.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={c.id === active}
                  onClick={() => pick(c.id)}
                  className={`min-h-11 px-4 py-2 text-sm font-semibold transition-colors ${
                    c.id === active ? 'bg-gold-bright text-ink' : 'border border-paper/25 text-paper/80 hover:border-paper'
                  }`}
                >
                  {c.label}: <Sum text={c.question} />
                </button>
              ))}
            </div>

            <div className="mt-10 grid items-center gap-8 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="font-display text-[clamp(2.1rem,3.9vw,4.2rem)] lg:max-xl:text-[2.2rem] whitespace-nowrap leading-none font-light tracking-tight">
                  <Sum text={challenge.question} />
                </p>
                <p className="mt-4 font-display text-[clamp(2rem,3.7vw,3.8rem)] whitespace-nowrap leading-none" aria-live="polite">
                  ={' '}
                  {phase === 'done' ? (
                    <span key={challenge.id} className="animate-fade-up inline-block text-gold-bright">
                      {challenge.answer}
                    </span>
                  ) : (
                    <span className="text-paper/30">?</span>
                  )}
                </p>
              </div>

              {/* countdown ring */}
              <button
                type="button"
                onClick={start}
                disabled={phase === 'running'}
                className="group relative mx-auto grid h-32 w-32 xl:h-40 xl:w-40 place-items-center disabled:cursor-default"
                aria-label={phase === 'running' ? `${left} seconds left` : 'Start the 5-second timer'}
              >
                <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(247 241 227 / 0.12)" strokeWidth="6" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="var(--color-gold-bright)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={RING}
                    strokeDashoffset={RING * (1 - (left ?? SECONDS) / SECONDS)}
                    className="transition-[stroke-dashoffset] duration-1000 ease-linear"
                  />
                </svg>
                <span className="text-center leading-none">
                  {phase === 'running' ? (
                    <span className="font-display text-5xl text-gold-bright">{left}</span>
                  ) : (
                    <>
                      <span className="block font-display text-4xl text-gold-bright">5</span>
                      <span className="mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-paper/70 group-hover:text-paper">
                        {phase === 'done' ? 'Again' : 'Start'}
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>

            <div className="mt-10 border-t border-paper/15 pt-6">
              {phase === 'done' ? (
                <ol className="grid gap-3">
                  {challenge.steps.map((step, i) => (
                    <li
                      key={step}
                      className="animate-fade-up flex gap-3 text-[0.98rem] text-paper/85"
                      style={{ animationDelay: `${i * 160}ms` }}
                    >
                      <span className="font-display text-gold-bright italic">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-paper/75">
                  {phase === 'running' ? 'Think fast…' : 'Press the timer, try it in 5 seconds, then see the Vedic way.'}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page relative mt-12 lg:mt-16">
        <div className="grid border border-paper/15 lg:grid-cols-3">
        <Reveal className="flex flex-col justify-between gap-8 p-8 lg:p-10">
          <h3 className={stepTitle}>
            It's not possible in <em className="text-gold-soft italic">normal multiplication</em>
          </h3>
          <p aria-hidden="true" className="relative w-fit font-hand text-[2.4rem] leading-none whitespace-nowrap text-paper/75 after:absolute after:-inset-x-2 after:top-1/2 after:h-[3px] after:-rotate-6 after:bg-gold-bright">
            {challenges[0].question}
          </p>
        </Reveal>

        <Reveal delay={120} className="border-paper/15 p-8 max-lg:border-y lg:border-x lg:p-10">
          <h3 className={stepTitle}>Does your child</h3>
          <ul className="mt-6 grid gap-3">
            {painPoints.map((point) => (
              <li key={point} className="flex items-center gap-3 text-[1.05rem] text-paper/90">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-bright text-ink">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={240} className="bg-paper/[0.05] p-8 lg:p-10">
          <h3 className={stepTitle}>
            Then the solution is <em className="text-gold-bright italic">Vedic Maths!</em>
          </h3>
          <DemoNote tone="light" className="mt-6" />
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Button href={enrollCta.href} variant="gold">{enrollCta.label}</Button>
            <p className="font-hand text-2xl text-gold-soft">Seats are filling fast!</p>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
