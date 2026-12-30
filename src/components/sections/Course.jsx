import { courseFeatures, coursePillars, taglines, onlineCourse, uniquePoints } from '../../data/content'
import CertificateCard from '../ui/CertificateCard'
import Icon from '../ui/Icon'
import { Diamond, Reveal, SectionHeading } from '../ui/primitives'
import { CubesArt } from '../ui/SectionArt'
import { BatchFigure, HoursFigure, LevelsFigure } from './CourseFigures'

// same order as uniquePoints
const figures = [
  { Figure: BatchFigure, tint: 'bg-gold-soft' },
  { Figure: HoursFigure, tint: 'bg-teal-soft' },
  { Figure: LevelsFigure, tint: 'bg-gold-bright' },
]

export default function Course() {
  return (
    <section id="course" className="relative isolate overflow-hidden bg-paper-deep py-20 md:py-28">
      <CubesArt />
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="04"
            label={onlineCourse}
            tagline={taglines.course}
            title={
              <>
                What makes us <em>unique?</em>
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

        {/* the 3 headline points, each with a drawing of its claim */}
        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {uniquePoints.map((p, i) => {
            const { Figure, tint } = figures[i]
            return (
              <Reveal as="li" key={p.title} delay={i * 110} className="lift flex flex-col border border-ink/10 bg-[#fffcf3]">
                <div className={`h-52 px-6 pt-6 xl:h-60 ${tint} ${i < 2 ? 'pb-6' : ''}`}>
                  <Figure />
                </div>
                <div className="relative flex-1 px-7 pt-9 pb-9 sm:px-9">
                  <span className="absolute -top-8 right-7 grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-[#fffcf3] pr-1 font-display text-4xl leading-none font-light text-gold italic">
                    {i + 1}
                  </span>
                  <h3 className="pr-14 font-display text-[1.75rem] leading-tight text-balance xl:text-[1.9rem]">{p.title}</h3>
                  <p className="mt-3 text-[1.08rem] leading-relaxed font-semibold text-teal-deep">{p.lead}</p>
                  {p.text && <p className="mt-1 text-[1.02rem] leading-relaxed text-ink-soft">{p.text}</p>}
                </div>
              </Reveal>
            )
          })}
        </ol>

        {/* what every course includes: a ticked page from a spiral notebook */}
        <Reveal className="mt-6 border border-ink/10 bg-[#fffcf3]">
          <div aria-hidden="true" className="h-9 border-b border-ink/10 bg-[radial-gradient(circle,var(--color-paper-deep)_6px,rgb(22_21_15/0.25)_6.5px,transparent_7.5px)] bg-[length:32px_36px] bg-center" />
          <div className="grid gap-x-10 px-6 py-8 sm:px-9 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-center lg:py-10">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-7">
              <h3 className="-rotate-3 font-hand text-[2.4rem] leading-[0.95] text-teal-deep">Every course includes</h3>
              <CertificateCard className="mb-3" />
            </div>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:mt-0 xl:grid-cols-3">
              {courseFeatures.map((f) => (
                <li key={f.title} className="flex items-center gap-4 border-b border-dashed border-ink/25 py-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-soft">
                    <Icon name={f.icon} className="h-6 w-6" />
                  </span>
                  <span className="flex-1 font-display text-[1.25rem] leading-snug">{f.title}</span>
                  <svg viewBox="0 0 28 24" className="h-6 w-7 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 13c3 2 5 5 6 8C13 13 18 7 25 3" />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
