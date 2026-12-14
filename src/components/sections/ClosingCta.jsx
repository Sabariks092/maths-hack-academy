import { contact, courseValue, enrollCta } from '../../data/content'
import Icon from '../ui/Icon'
import UspBadge from '../ui/UspBadge'
import { Button, Diamond, Reveal } from '../ui/primitives'

export default function ClosingCta() {
  return (
    <section id="enroll" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgb(226_178_60/0.18),transparent_65%)]" />
      <div className="container-page relative grid items-center gap-16 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-paper/70">
            <Diamond /> New Batch, New Beginning! · Limited seats
          </p>
          <Reveal variant="clip" delay={120}>
            <h2 className="mt-8 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.02] font-light tracking-[-0.025em] text-balance">
              Unlock the joy of learning maths <em className="italic text-gold-bright">with Vedic Maths.</em>
            </h2>
          </Reveal>
          <span className="heading-rule mt-6 block h-[3px] w-16 bg-gradient-to-r from-gold to-gold-bright" />
          <p className="mt-8 max-w-lg text-[1.05rem] leading-relaxed text-paper/75">
            Discover amazing Vedic Maths techniques that make calculations faster, easier, and more enjoyable! For
            students of Grade 4 and above.
          </p>
          <ul className="mt-9 grid max-w-xl gap-4">
            {courseValue.map((point) => (
              <li key={point.text} className="flex items-center gap-4 text-[1.02rem] text-paper">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-bright/50 text-gold-bright">
                  <Icon name={point.icon} className="h-5 w-5" />
                </span>
                {point.text}
              </li>
            ))}
          </ul>
          <div className="mt-11 flex flex-wrap items-center gap-4">
            <Button href={enrollCta.href} variant="gold">
              {enrollCta.label}
            </Button>
            <Button href={contact.phoneHref} variant="outline-light">
              Call {contact.phone}
            </Button>
          </div>
        </Reveal>

        <Reveal variant="zoom" delay={150} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md">
            <div className="absolute -top-8 -right-2 z-10 w-32 -rotate-12 sm:-right-8 sm:w-40">
              <UspBadge className="w-full text-[13px] sm:text-[16px]" />
            </div>
            <div className="rounded-t-full bg-paper px-6 pt-16 pb-8 sm:px-10 sm:pt-20">
              <img
                src="/assets/book-stack.svg"
                alt="A stack of three books titled Vedic Maths, Sharpen Your Mind and Achieve More"
                width="460"
                height="320"
                loading="lazy"
                className="animate-float w-full"
              />
            </div>
            <figcaption className="mt-5 text-center font-hand text-2xl text-gold-soft">
              Sharpen your mind. Achieve more.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
