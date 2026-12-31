import { contact, courseValue, enrollCta, onlineCourse, socialLinks } from '../../data/content'
import CertificateCard from '../ui/CertificateCard'
import { DemoNote } from '../ui/Demo'
import Icon from '../ui/Icon'
import { RaysArt } from '../ui/SectionArt'
import UspBadge from '../ui/UspBadge'
import { Button, Diamond, Reveal } from '../ui/primitives'

export default function ClosingCta() {
  return (
    <section id="enroll" className="relative isolate overflow-hidden bg-gold-soft">
      <RaysArt at="76% 58%" className="opacity-30 [mask-image:radial-gradient(circle_at_76%_58%,black_20%,transparent_62%)]" />
      <div className="container-page grid items-center gap-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">
            <Diamond className="shrink-0 bg-teal-deep!" /> {onlineCourse} · New Batch, New Beginning! · Limited seats
          </p>
          <Reveal variant="clip" delay={120}>
            <h2 className="mt-7 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.02] font-light tracking-[-0.025em] text-balance">
              Unlock the joy of learning maths <em className="text-teal-deep italic">with Vedic Maths.</em>
            </h2>
          </Reveal>
          <span className="heading-rule mt-6 block h-[3px] w-16 bg-teal-deep" />
          <p className="mt-7 max-w-xl text-[1.1rem] leading-relaxed text-ink-soft">
            Discover amazing Vedic Maths techniques that make calculations faster, easier, and more enjoyable! For
            students of Grade 4 and above.
          </p>
          <ul className="mt-8 grid max-w-xl gap-4">
            {courseValue.map((point) => (
              <li key={point.text} className="flex items-center gap-4 text-[1.05rem] font-medium">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fffcf3] text-teal-deep">
                  <Icon name={point.icon} className="h-5 w-5" />
                </span>
                {point.text}
              </li>
            ))}
          </ul>
          <DemoNote className="mt-9 border-teal-deep!" />

          {/* contact details, with the social links underneath */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={enrollCta.href}>{enrollCta.label}</Button>
            <Button href={contact.phoneHref} variant="outline">
              Call {contact.phone}
            </Button>
            <Button href={contact.emailHref} variant="outline">
              {contact.email}
            </Button>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2.5 font-semibold"
                >
                  <Icon name={link.icon} className="h-6 w-6 text-teal-deep" />
                  <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-teal-deep group-hover:text-teal-deep">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="zoom" delay={150} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute top-0 -right-1 z-10 w-28 -rotate-12 sm:w-36">
              <UspBadge className="w-full text-[11.5px] sm:text-[14.5px]" />
            </div>
            <div className="rounded-t-full bg-teal-deep px-6 pt-24 pb-10 sm:px-12 sm:pt-32 sm:pb-14">
              <img
                src="/assets/book-stack.svg"
                alt="A stack of three books titled Vedic Maths, Sharpen Your Mind and Achieve More"
                width="460"
                height="320"
                loading="lazy"
                className="animate-float w-full"
              />
            </div>
            {/* certificate tag pinned over the foot of the arch */}
            <div className="flex flex-col items-center gap-x-10 gap-y-6 sm:flex-row sm:items-end">
              <CertificateCard className="-mt-6 shrink-0 sm:-mt-10 sm:-ml-3" />
              <figcaption className="text-center font-hand text-[1.8rem] leading-tight text-teal-deep sm:text-left">
                Sharpen your mind. Achieve more.
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
