import { introduction, objectives, taglines } from '../../data/content'
import { Reveal, SectionHeading } from '../ui/primitives'
import SquareTrick from './SquareTrick'

export default function Method() {
  return (
    <section id="method" className="py-24 md:py-32">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              label="The method"
              tagline={taglines.method}
              title={
                <>
                  What is Vedic Maths? <em>A smarter way to calculate.</em>
                </>
              }
            />
            <Reveal delay={260} className="mt-8 grid gap-6 text-[1.05rem] leading-relaxed text-ink-soft sm:grid-cols-2 sm:gap-10">
              {introduction.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={150} className="lg:col-span-5">
            <figure className="relative">
              <img
                src="/assets/geometry-set.svg"
                alt="A protractor, set square and pencil — the tools of a maths classroom"
                width="520"
                height="360"
                loading="lazy"
                className="animate-float w-full"
              />
              <figcaption className="absolute -bottom-2 right-2 font-hand text-xl text-muted rotate-[-3deg]">
                ancient techniques, modern success
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Objectives of the program (course document) */}
        <div className="mt-20 grid gap-10 border-t border-ink/15 pt-14 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="left" className="lg:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">Objectives of the program</p>
            <h3 className="mt-3 font-display text-[1.9rem] leading-tight font-light">
              The program <em className="text-gold italic">aims to</em>
            </h3>
          </Reveal>
          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {objectives.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 70}
                className="lift flex items-center gap-4 border border-ink/10 bg-[#fffcf3] px-5 py-4"
              >
                <span className="font-display text-2xl font-light text-gold italic">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[0.98rem] font-semibold text-ink">{item}</span>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-20 md:mt-24">
          <SquareTrick />
        </Reveal>
      </div>
    </section>
  )
}
