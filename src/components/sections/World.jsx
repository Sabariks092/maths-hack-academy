import { curriculumNote, taglines, world } from '../../data/content'
import Icon from '../ui/Icon'
import { Reveal, SectionHeading } from '../ui/primitives'
import { GlobeArt } from '../ui/SectionArt'

export default function World() {
  return (
    <section id="world" className="relative isolate py-20 md:py-28">
      <GlobeArt />
      <div className="container-page">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="05"
            label="Around the world"
            tagline={taglines.world}
            title={
              <>
                Vedic Maths <em>around the world</em>
              </>
            }
          />
          <Reveal delay={200} className="lg:col-span-5">
            <p className="text-[1.075rem] leading-relaxed text-ink-soft">{world.text}</p>
          </Reveal>
        </div>

        {/* one stamp per country, joined by a flight path */}
        <Reveal className="relative mt-12 overflow-hidden bg-teal-deep px-6 py-10 sm:px-10 sm:py-12">
          <svg viewBox="0 0 1300 260" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full text-gold-bright lg:block" fill="none" aria-hidden="true">
            <path d="M-10 210C120 20 250 20 340 130s190 130 300 10 220-110 310 10 210 90 360-110" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 11" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="relative grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-7">
            {world.countries.map(({ name, flag }, n) => (
              <li key={name} className={`stamp p-4 lg:max-xl:p-3 transition-transform duration-500 hover:-translate-y-2 hover:rotate-0 ${n % 2 ? 'rotate-2 lg:translate-y-3' : '-rotate-2 lg:-translate-y-2'}`}>
                <img src={`/assets/flags/${flag}.svg`} alt="" width="640" height="480" className="aspect-[4/3] w-full ring-1 ring-ink/10" />
                <span className="mt-3 block text-center font-display text-[1.15rem] leading-tight sm:text-[1.35rem] lg:max-xl:text-[1.05rem]">{name}</span>
              </li>
            ))}
            <li className="grid place-items-center">
              <span className="grid aspect-square w-full max-w-[10.5rem] rotate-6 place-items-center rounded-full border-2 border-gold-bright p-1.5">
                <span className="grid h-full w-full place-items-center rounded-full border border-dashed border-gold-bright px-3 text-center font-hand text-2xl leading-[0.95] text-gold-soft lg:text-xl xl:text-2xl">
                  and several other nations
                </span>
              </span>
            </li>
          </ul>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <blockquote className="flex h-full flex-col justify-center bg-gold-soft/60 p-8 sm:p-12">
              <span aria-hidden="true" className="h-12 font-display text-8xl leading-none text-gold">“</span>
              <p className="mt-4 font-display text-[1.5rem] leading-snug font-light text-ink italic xl:text-[1.8rem]">{world.endorsement}</p>
            </blockquote>
          </Reveal>

          <Reveal delay={120} className="bg-ink p-8 text-paper sm:p-12 lg:col-span-7">
            <h3 className="font-display text-[1.75rem] leading-tight font-light text-gold-bright">Importance in today&apos;s curriculum</h3>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-paper/85">{world.curriculum}</p>

            <p className="mt-7 font-hand text-[1.7rem] leading-tight text-gold-soft">It helps students</p>
            <ul className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {world.helps.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[1.02rem]">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-bright" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-paper/15 pt-6 font-display text-[1.35rem] leading-snug">{world.closing}</p>
            <p className="mt-4 flex gap-3 text-[0.95rem] leading-relaxed text-paper/80">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold-bright" />
              <span>
                <span className="font-semibold text-paper">Note: </span>
                {curriculumNote}
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
