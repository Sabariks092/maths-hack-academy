import { trainer } from '../../data/content'
import { Diamond, Reveal, SectionLabel } from '../ui/primitives'

export default function Trainer() {
  return (
    <section id="trainer" className="bg-paper-deep py-24 md:py-32">
      <div className="container-page grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          {/* TODO: swap the monogram for a photo of the trainer when one is available */}
          <figure className="relative mx-auto max-w-sm lg:sticky lg:top-28">
            <div className="grid aspect-[4/5] place-items-center rounded-t-full border border-ink/10 bg-teal text-paper">
              <div className="text-center">
                <p className="font-display text-[7rem] leading-none font-light italic tracking-[-0.04em] text-gold-soft">
                  {trainer.initials}
                </p>
                <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-paper/70">
                  Vedic Maths Trainer
                </p>
              </div>
            </div>
            <figcaption className="mt-5 border-t border-ink/15 pt-4">
              <p className="font-display text-2xl">{trainer.name}</p>
              <p className="mt-1 text-sm text-muted">{trainer.credentials}</p>
              <p className="mt-1 text-sm font-semibold text-teal">{trainer.role}</p>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <SectionLabel index="04" label="About the trainer" />
            <h2 className="mt-8 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.04] font-light tracking-[-0.02em] text-balance">
              Meet <em className="italic text-gold">{trainer.name}</em>
            </h2>
          </Reveal>

          <Reveal delay={120} className="mt-8 grid gap-6 text-[1.05rem] leading-relaxed text-ink-soft">
            {trainer.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-12 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">Training that helps in</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {trainer.focus.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border border-ink/20 bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
                >
                  <Diamond /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
