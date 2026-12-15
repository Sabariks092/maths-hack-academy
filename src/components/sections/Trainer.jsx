import { contact, trainer, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import { Button, Diamond, Reveal, SectionHeading } from '../ui/primitives'

export default function Trainer() {
  return (
    <section id="trainer" className="bg-paper-deep py-24 md:py-32">
      <div className="container-page grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:pt-6">
          <SectionHeading
            index="08"
            label="About the trainer"
            tagline={trainer.title}
            title={
              <>
                Meet <em>{trainer.name}</em>
              </>
            }
          />

          <Reveal delay={120} className="mt-8 grid gap-6 text-[1.05rem] leading-relaxed text-ink-soft">
            {trainer.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-12 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">Training that helps in</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              {trainer.focus.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border border-ink/20 bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
                >
                  <Diamond /> {item}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button href={enrollCta.href}>{enrollCta.label}</Button>
              <a href={contact.phoneHref} className="group inline-flex items-center gap-3 text-sm font-semibold text-ink">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-colors group-hover:border-gold group-hover:bg-gold-bright">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                Contact: {contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal variant="right" className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-t-full border border-ink/10 bg-[#f6e3b4]">
              <img
                src="/assets/trainer-illustration.webp"
                alt="Illustration of a smiling Vedic Maths teacher in glasses, holding a tablet and pointing at a chalkboard that shows 25² = 625 and 48 × 12 = 576"
                width="970"
                height="880"
                loading="lazy"
                className="block aspect-[485/440] w-full object-cover mix-blend-multiply"
              />
            </div>
            <figcaption className="mt-5 border-t border-ink/15 pt-4">
              <p className="font-display text-2xl">{trainer.name}</p>
              <p className="mt-1 text-sm text-muted">{trainer.credentials}</p>
              <p className="mt-1 text-sm font-semibold text-teal">{trainer.role}</p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
