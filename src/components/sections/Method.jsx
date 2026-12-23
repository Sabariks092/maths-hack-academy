import { introduction, taglines } from '../../data/content'
import { Reveal, SectionHeading } from '../ui/primitives'
import { SutraArt } from '../ui/SectionArt'
import SquareTrick from './SquareTrick'

export default function Method() {
  return (
    <section id="method" className="relative isolate py-24 md:py-32">
      <SutraArt />
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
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
            <Reveal delay={260} className="mt-8 max-w-xl">
              <p className="text-[1.15rem] leading-relaxed text-ink">{introduction[0]}</p>
              {introduction.slice(1).map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 border-l-2 border-gold pl-5 text-[1.02rem] leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={150} className="lg:col-span-6">
            <figure className="relative mx-auto max-w-xl lg:max-w-none">
              <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[6%] -z-10 h-[18%] rounded-[50%] bg-ink/10 blur-2xl" />
              <img
                src="/assets/vedic-maths-desk.webp"
                alt="A notepad titled Vedic Maths listing Faster Calculation, Mental Math, Simple Techniques and Higher Accuracy, with books, a plant, a set square, a protractor and a pencil"
                width="1100"
                height="687"
                loading="lazy"
                className="animate-float w-full"
              />
              <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                <span className="font-hand text-2xl whitespace-nowrap text-teal">25² = 625</span>
                <span className="text-right text-xs uppercase tracking-[0.18em] text-muted">Ancient techniques, modern success</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Objectives of the program (course document), hidden for now:
        <div className="mt-20 gap-10 border-ink/15 pt-14  lg:gap-10">
          <Reveal variant="left" className="mb-8">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">Objectives of the program</p>
            <h3 className="mt-3 font-display text-[1.9rem] leading-tight font-light">
              The program <em className="text-gold italic">aims to</em>
            </h3>
          </Reveal>
          <ol className="grid gap-3 sm:grid-cols-3 lg:col-span-12">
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
        */}

        <Reveal className="mt-20 md:mt-24">
          <SquareTrick />
        </Reveal>
      </div>
    </section>
  )
}
