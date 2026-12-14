import { comparison, taglines, enrollCta } from '../../data/content'
import { Button, Reveal, SectionHeading } from '../ui/primitives'

export default function Compare() {
  return (
    <section id="compare" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          index="04"
          label="Abacus vs Vedic Maths"
          align="center"
          tagline={taglines.compare}
          title={
            <>
              Abacus <span className="font-normal text-muted">vs</span> <em>Vedic Maths</em>
            </>
          }
        />

        <div className="relative mt-14 overflow-hidden border border-ink/10 bg-[#fffcf3] shadow-[0_30px_60px_-40px_rgb(22_21_15/0.45)]">
          {/* header row */}
          <div className="grid grid-cols-2 border-b border-ink/10 md:grid-cols-[1fr_14rem_1fr]">
            <p className="px-5 py-5 text-center font-display text-2xl sm:text-3xl md:text-right">Abacus</p>
            <div className="hidden place-items-center bg-ink md:grid">
              <span className="grid h-14 w-14 animate-[pulse_2.4s_ease-in-out_infinite] place-items-center rounded-full border-2 border-gold-bright font-display text-xl text-gold-bright italic motion-reduce:animate-none">
                vs
              </span>
            </div>
            <p className="bg-gold-soft/40 px-5 py-5 text-center font-display text-2xl text-gold sm:text-3xl md:text-left">
              <em className="italic">Vedic Maths</em>
            </p>
          </div>

          <dl>
            {comparison.map((row, i) => (
              <Reveal
                key={row.point}
                delay={i * 80}
                className="group grid grid-cols-2 border-b border-ink/10 last:border-0 md:grid-cols-[1fr_14rem_1fr]"
              >
                <dt className="col-span-2 bg-ink px-5 py-2 text-center text-[0.68rem] font-bold uppercase tracking-[0.18em] text-gold-bright md:order-2 md:col-span-1 md:grid md:place-items-center md:py-5 md:text-xs">
                  {row.point}
                </dt>
                <dd className="px-5 py-5 text-center text-[0.95rem] text-ink-soft transition-colors group-hover:bg-paper md:order-1 md:text-right">
                  {row.abacus}
                </dd>
                <dd className="bg-gold-soft/20 px-5 py-5 text-center text-[0.95rem] font-semibold text-ink transition-colors group-hover:bg-gold-soft/50 md:order-3 md:text-left">
                  {row.vedic}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-[1.05rem] text-ink-soft">Seats are filling fast — grab this golden opportunity at the earliest!</p>
          <Button href={enrollCta.href}>{enrollCta.label}</Button>
        </Reveal>
      </div>
    </section>
  )
}
