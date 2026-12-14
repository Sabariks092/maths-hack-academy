import { useEffect, useState } from 'react'
import { challenges, painPoints, taglines, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import { Button, Reveal, SectionHeading } from '../ui/primitives'

const SECONDS = 5
const RING = 2 * Math.PI * 52

/** Poster challenges: a 5-second countdown, then the answer and the Vedic steps. */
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
    <section id="challenge" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(226_178_60/0.16),transparent_65%)]" />
      <div className="container-page relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="03"
            label="The 5-second challenge"
            tone="light"
            tagline={taglines.challenge}
            title={
              <>
                Can your child solve this sum in <em>5 seconds?</em>
              </>
            }
          />

          <Reveal delay={260} className="mt-10">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-paper/60">Does your child</p>
            <ul className="mt-4 grid gap-3">
              {painPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-[1.05rem] text-paper/90">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-bright text-ink">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[1.05rem] leading-relaxed text-paper/75">
              It's not possible in normal multiplication — <span className="font-semibold text-gold-bright">but it is possible through Vedic Maths!</span>
            </p>
          </Reveal>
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
                  className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    c.id === active ? 'bg-gold-bright text-ink' : 'border border-paper/25 text-paper/80 hover:border-paper'
                  }`}
                >
                  {c.label}: {c.question}
                </button>
              ))}
            </div>

            <div className="mt-10 grid items-center gap-8 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none font-light tracking-tight">
                  {challenge.question}
                </p>
                <p className="mt-4 font-display text-[clamp(2rem,4.6vw,3.2rem)] leading-none" aria-live="polite">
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
                className="group relative mx-auto grid h-32 w-32 place-items-center disabled:cursor-default"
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
                <p className="text-sm text-paper/60">
                  {phase === 'running' ? 'Think fast…' : 'Press the timer, try it in 5 seconds, then see the Vedic way.'}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button href={enrollCta.href} variant="gold">{enrollCta.label}</Button>
            <p className="font-hand text-2xl text-gold-soft">Seats are filling fast!</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
