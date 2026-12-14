import { courseFeatures, coursePillars, outcomes, taglines, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import { Button, Diamond, Reveal, SectionHeading } from '../ui/primitives'

export default function Course() {
  return (
    <section id="course" className="relative overflow-hidden bg-paper-deep py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="05"
            label="The course"
            tagline={taglines.course}
            title={
              <>
                What makes our Vedic Maths course <em>special and unique</em>
              </>
            }
          />
          <Reveal delay={200} className="lg:col-span-5">
            <ul className="grid grid-cols-2 gap-px bg-ink/10">
              {coursePillars.map((pillar) => (
                <li key={pillar} className="flex items-center gap-3 bg-paper-deep px-4 py-4 text-sm font-semibold text-ink">
                  <Diamond /> {pillar}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* the 10 features */}
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {courseFeatures.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              variant="zoom"
              delay={(i % 5) * 80}
              className="lift group relative overflow-hidden border border-ink/10 bg-[#fffcf3] px-5 pt-6 pb-6 hover:border-gold/60"
            >
              <span className="absolute top-3 right-4 font-display text-4xl font-light text-ink/[0.07] italic transition-colors duration-500 group-hover:text-gold/30">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold-bright transition-transform duration-500 group-hover:rotate-[12deg] group-hover:scale-110">
                <Icon name={f.icon} />
              </span>
              <p className="mt-5 font-display text-[1.2rem] leading-snug">{f.title}</p>
              {f.text && <p className="mt-1 text-sm text-muted">{f.text}</p>}
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gold to-gold-bright transition-[width] duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </ol>

        {/* outcomes */}
        <div className="mt-20 grid gap-10 border-t border-ink/15 pt-14 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-4">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">Benefits to students</p>
            <h3 className="mt-3 font-display text-[1.9rem] leading-tight font-light">
              Students completing the course <em className="text-gold italic">will be able to</em>
            </h3>
            <Button href={enrollCta.href} className="mt-8">{enrollCta.label}</Button>
          </Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {outcomes.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 70}
                className="flex items-start gap-4 border-b border-ink/10 py-5 text-[1.02rem] text-ink"
              >
                <Icon name="check" className="mt-0.5 h-6 w-6 shrink-0 text-teal" />
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
