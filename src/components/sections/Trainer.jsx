import { contact, demoClass, trainer, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import Rosette from '../ui/Rosette'
import { Arrow, Button, Reveal, SectionHeading } from '../ui/primitives'
import { CompassArt } from '../ui/SectionArt'

// same order as trainer.focus
const focusIcons = ['book', 'target', 'mind', 'exam']

export default function Trainer() {
  return (
    <section id="trainer" className="graph-paper relative isolate overflow-hidden py-20 md:py-28">
      <CompassArt />
      <div className="container-page">
        <div className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="06"
              label="About the trainer"
              tagline={trainer.title}
              title={
                <>
                  Meet <em>{trainer.name}</em>
                </>
              }
            />

            {/* her introduction, written as a note on ruled paper */}
            <Reveal delay={120} className="relative mt-12">
              <span aria-hidden="true" className="absolute -top-4 left-12 z-10 h-8 w-28 -rotate-3 bg-gold-bright/70" />
              <div className="ruled-paper relative py-8 pr-6 pl-12 shadow-[0_28px_50px_-32px_rgb(22_21_15/0.45)] sm:pr-10 sm:pl-20">
                <span aria-hidden="true" className="absolute inset-y-0 left-8 w-px bg-gold/60 sm:left-14" />
                <div className="grid gap-8 text-[1.05rem] leading-8 text-ink-soft">
                  {trainer.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <p aria-hidden="true" className="mt-8 h-16 -rotate-2 font-hand text-[2.6rem] leading-[4rem] text-teal-deep">{trainer.name}</p>
              </div>
            </Reveal>
          </div>

          {/* portrait in a double arch, with a certified seal and a name card */}
          <Reveal variant="right" className="lg:col-span-5">
            <figure className="relative mx-auto max-w-md pt-5 pl-5 lg:max-w-none">
              <span aria-hidden="true" className="absolute top-0 left-0 h-[85%] w-[94%] rounded-t-full border-2 border-gold" />
              <div className="relative overflow-hidden rounded-t-full bg-[#f6e3b4]">
                <img
                  src="/assets/trainer-illustration.webp"
                  alt="Illustration of a smiling Vedic Maths teacher in glasses, holding a tablet and pointing at a chalkboard that shows 25² = 625 and 48 × 12 = 576"
                  width="970"
                  height="880"
                  loading="lazy"
                  className="mt-[16%] block w-full mix-blend-multiply"
                />
              </div>
              <div className="absolute top-2 -right-2 w-28 rotate-12 drop-shadow-[0_12px_18px_rgb(200_145_42/0.35)] xl:w-32">
                <Rosette className="w-full text-[12px] xl:text-[13.5px]">
                  <Icon name="cap" className="mb-[0.2em] h-[3.4em] w-[3.4em]" />
                  <span className="font-bold tracking-[0.06em] uppercase">Certified</span>
                </Rosette>
              </div>
              <figcaption className="relative z-10 mx-auto -mt-8 w-[88%] -rotate-2 bg-teal-deep px-6 py-5 text-center text-paper shadow-[0_24px_40px_-24px_rgb(22_21_15/0.6)]">
                <p className="font-display text-[1.7rem] leading-tight">{trainer.name}</p>
                <p className="mt-1">{trainer.credentials}</p>
                <p className="mt-1 font-semibold text-gold-soft">{trainer.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* what the training helps with */}
        <Reveal className="mt-16 grid items-center gap-x-10 gap-y-6 lg:grid-cols-[11rem_minmax(0,1fr)]">
          <h3 className="-rotate-3 font-hand text-[2.2rem] leading-[0.95] text-teal-deep">Training that helps in</h3>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {trainer.focus.map((item, i) => (
              <li
                key={item}
                className="lift flex flex-col items-center gap-4 rounded-t-full border border-ink/10 bg-[#fffcf3] px-3 pt-9 pb-6 text-center"
              >
                <span className={`grid h-16 w-16 place-items-center rounded-full ${i % 2 ? 'bg-teal-soft' : 'bg-gold-soft'}`}>
                  <Icon name={focusIcons[i]} className="h-8 w-8" />
                </span>
                <span className="font-display text-[1.2rem] leading-tight sm:text-[1.35rem]">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10 grid border border-ink/10 bg-[#fffcf3] lg:grid-cols-2 xl:grid-cols-[3fr_2fr]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 px-5 py-6 sm:px-8">
            <Button href={enrollCta.href}>{enrollCta.label}</Button>
            <a href={contact.phoneHref} className="group inline-flex items-center gap-3 font-semibold text-ink">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-gold group-hover:bg-gold-bright">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              Contact: {contact.phone}
            </a>
            <a href={contact.emailHref} className="group inline-flex items-center gap-3 font-semibold text-ink">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-gold group-hover:bg-gold-bright">
                <Icon name="mail" className="h-5 w-5" />
              </span>
              {contact.email}
            </a>
          </div>
          <a href={enrollCta.href} className="group flex items-center justify-between gap-6 bg-gold-bright px-5 py-5 transition-colors hover:bg-gold-soft sm:px-8">
            <span>
              <span className="block font-display text-2xl leading-tight">{demoClass.title}</span>
              <span className="mt-1 block text-[0.95rem] leading-snug">{demoClass.text}</span>
            </span>
            <Arrow className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
