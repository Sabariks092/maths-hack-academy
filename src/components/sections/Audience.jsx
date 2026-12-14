import { audienceFacts, taglines } from '../../data/content'
import Icon from '../ui/Icon'
import { Reveal, SectionLabel } from '../ui/primitives'

export default function Audience() {
  return (
    <section id="who" className="relative overflow-hidden bg-teal py-24 text-paper md:py-32">
      <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="03" label="Who can learn" tone="light" />
            <p className="mt-8 -rotate-2 font-hand text-[1.8rem] leading-tight text-gold-soft">{taglines.audience}</p>
            <h2 className="mt-5font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.04] font-light tracking-[-0.02em] text-balance">
              From Grade 4 students to exam aspirants — <em className="italic text-gold-soft">anyone can learn.</em>
            </h2>
          </Reveal>

          <ul className="mt-14 grid gap-px bg-paper/20 sm:grid-cols-3">
            {audienceFacts.map((fact, i) => (
              <Reveal as="li" key={fact.title} delay={i * 110} className="bg-teal py-6 sm:px-6 sm:first:pl-0">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-paper/10 text-gold-soft">
                  <Icon name={fact.icon} className="h-7 w-7" />
                </span>
                <p className="mt-5 font-display text-xl leading-snug">{fact.title}</p>
                <p className="mt-2 text-sm text-paper/70">{fact.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={300}>
            <p className="mt-10 font-hand text-[1.7rem] leading-tight text-paper">
              Think faster. Calculate <span className="text-gold-soft">smarter</span>. Excel in maths!
            </p>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-5">
          <figure className="relative bg-paper px-6 pt-8 pb-6 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] sm:px-10 lg:rotate-[1.5deg]">
            <img
              src="/assets/online-class.svg"
              alt="A laptop showing an online maths class: a worked sum on the board beside three student video tiles"
              width="430"
              height="280"
              loading="lazy"
              className="w-full"
            />
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-4">
              <span className="font-hand text-2xl text-teal">learn · practise · grow</span>
              <span className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">Online classes</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
