import { curriculumNote, taglines, world } from '../../data/content'
import Icon from '../ui/Icon'
import { Reveal, SectionHeading } from '../ui/primitives'

export default function World() {
  return (
    <section id="world" className="py-24 md:py-32">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <SectionHeading
            index="06"
            label="Around the world"
            tagline={taglines.world}
            title={
              <>
                Vedic Maths <em>around the world</em>
              </>
            }
            intro={world.text}
          />

          <Reveal delay={260} className="mt-8 flex flex-wrap gap-2">
            {world.countries.map((country) => (
              <span
                key={country}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-[#fffcf3] px-4 py-2 text-sm font-semibold transition-colors hover:border-gold"
              >
                <Icon name="globe" className="h-4 w-4 text-teal" /> {country}
              </span>
            ))}
            <span className="inline-flex items-center px-2 py-2 text-sm text-muted">and several other nations</span>
          </Reveal>

          <Reveal delay={320}>
            <blockquote className="relative mt-12 border-l-4 border-gold bg-gold-soft/30 px-7 py-7">
              <span aria-hidden="true" className="absolute -top-6 left-4 font-display text-7xl leading-none text-gold">
                “
              </span>
              <p className="font-display text-[1.3rem] leading-snug font-light italic text-ink">{world.endorsement}</p>
            </blockquote>
          </Reveal>
        </div>

        <Reveal variant="right" delay={150} className="lg:col-span-6">
          <div className="relative bg-ink p-8 text-paper shadow-[0_30px_60px_-30px_rgb(22_21_15/0.55)] sm:p-10">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-bright">
              Importance in today's curriculum
            </p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-paper/85">{world.curriculum}</p>

            <p className="mt-8 font-hand text-2xl text-gold-soft">It helps students</p>
            <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {world.helps.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[0.98rem]">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-bright" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-paper/15 pt-6 font-display text-[1.25rem] leading-snug">
              {world.closing}
            </p>
            <p className="mt-6 flex gap-3 text-sm leading-relaxed text-paper/70">
              <Icon name="check" className="h-5 w-5 shrink-0 text-gold-bright" />
              <span>
                <span className="font-semibold text-paper">Note: </span>
                {curriculumNote}
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
