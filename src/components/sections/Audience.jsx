import { audienceFacts, taglines, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import { Button, Reveal, SectionHeading } from '../ui/primitives'
import { ChalkArt } from '../ui/SectionArt'

export default function Audience() {
  return (
    <section id="who" className="relative isolate overflow-hidden bg-teal py-20 text-paper md:py-28">
      <ChalkArt />
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-7"
            index="03"
            label="Who can learn"
            tone="light"
            tagline={taglines.audience}
            title={
              <>
                From Grade 4 students to exam aspirants — <em>anyone can learn.</em>
              </>
            }
          />

          <Reveal variant="right" delay={150} className="lg:col-span-5">
            <figure className="mx-auto max-w-[29rem] bg-paper px-6 pt-6 pb-5 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:px-9 lg:mr-0">
              <img
                src="/assets/class-laptop.svg"
                alt="A laptop showing a maths class: a worked sum on the board beside three student tiles"
                width="430"
                height="280"
                loading="lazy"
                className="w-full"
              />
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-ink/15 pt-4">
                <span className="font-hand text-2xl text-teal">learn · practise · grow</span>
                <span className="text-xs tracking-[0.12em] text-muted uppercase">Small batch · 5 to 10</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* the two school levels lead at half width, everyone else follows in thirds */}
        <Reveal as="ul" className="mt-12 grid gap-px border border-paper/25 bg-paper/25 md:mt-16 lg:grid-cols-6">
          {audienceFacts.map((fact, i) => {
            const level = i < 2
            return (
              <li
                key={fact.title}
                className={`group flex items-start gap-5 p-6 transition-colors duration-300 sm:p-8 ${
                  level ? 'bg-teal-deep lg:col-span-3 lg:items-center lg:p-10' : 'bg-teal hover:bg-teal-deep lg:col-span-2'
                }`}
              >
                <span
                  className={`grid shrink-0 place-items-center rounded-full ${
                    level ? 'h-14 w-14 bg-gold-bright text-ink sm:h-[4.5rem] sm:w-[4.5rem]' : 'h-14 w-14 bg-paper/15 text-gold-soft'
                  }`}
                >
                  <Icon name={fact.icon} className={level ? 'h-7 w-7 sm:h-9 sm:w-9' : 'h-7 w-7'} />
                </span>
                <div>
                  <h3 className={`font-display leading-snug ${level ? 'text-2xl sm:text-[1.9rem]' : 'text-[1.35rem]'}`}>{fact.title}</h3>
                  {fact.text && (
                    <p className={`mt-1.5 leading-relaxed ${level ? 'text-[1.05rem] text-gold-soft' : 'text-paper/90'}`}>{fact.text}</p>
                  )}
                </div>
              </li>
            )
          })}
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="font-hand text-[1.9rem] leading-tight">
            Think faster. Calculate <span className="text-gold-soft">smarter</span>. Excel in maths!
          </p>
          <Button href={enrollCta.href} variant="gold">{enrollCta.label}</Button>
        </Reveal>
      </div>
    </section>
  )
}
