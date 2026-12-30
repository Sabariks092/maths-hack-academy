import { schoolProgrammes } from '../../data/content'
import { Reveal, SectionHeading } from '../ui/primitives'
import { RaysArt } from '../ui/SectionArt'
import VideoCard from '../ui/VideoCard'

function Photo({ src, alt, caption, portrait, className = '' }) {
  return (
    <figure className={`group relative overflow-hidden bg-ink ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${portrait ? 'aspect-[4/5]' : 'aspect-[4/5] sm:aspect-[3/2]'}`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-4 pt-12 pb-3 font-display text-[1.05rem] leading-tight text-paper sm:text-[1.2rem]">
        {caption}
      </figcaption>
    </figure>
  )
}

function Programme({ school, place, logo, tagline, paragraphs, closing, cover, photos, video }) {
  return (
    <article className="bg-paper px-5 py-8 text-ink sm:px-9 sm:py-12 xl:px-14 xl:py-16">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <div className="flex items-center gap-5 sm:gap-7">
            <span className="grid shrink-0 place-items-center bg-white p-3 ring-1 ring-ink/10">
              <img src={logo.src} alt={`${school} logo`} width={logo.width} height={logo.height} className="h-20 w-auto sm:h-24" />
            </span>
            <h3 className="font-display text-[1.6rem] leading-tight text-balance sm:text-[2.1rem]">
              {school}
              <span className="mt-1 block font-sans text-base font-semibold text-muted">{place}</span>
            </h3>
          </div>
          <p className="mt-8 font-hand text-[1.9rem] leading-tight text-teal-deep">{tagline}</p>
          <div className="mt-4 grid gap-4 text-[1.05rem] leading-relaxed text-ink-soft">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <p className="mt-7 border-t border-ink/15 pt-6 font-display text-[1.35rem] leading-snug">{closing}</p>
        </Reveal>

        <Reveal variant="right" delay={120} className="lg:col-span-6">
          <figure className="relative rotate-1 bg-[#fffcf3] p-2.5 pb-4 shadow-[0_28px_50px_-28px_rgb(22_21_15/0.55)] ring-1 ring-ink/10 sm:p-3">
            <span aria-hidden="true" className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 -rotate-3 bg-gold-bright/70" />
            <img src={cover.src} alt={cover.alt} width="1280" height="860" loading="lazy" className="w-full" />
            <figcaption className="pt-3 text-center font-hand text-[1.9rem] leading-none text-teal-deep">{cover.caption}</figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:items-center">
        <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
          <VideoCard src={video.src} poster={video.poster} name={video.title} detail={school} label={`student video from ${school}`} className="-rotate-1" />
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
          {photos.map((photo, i) => (
            <Photo
              key={photo.src}
              {...photo}
              portrait={i < 3}
              className={i < 3 ? `sm:col-span-2 ${i === 0 ? 'max-sm:col-span-2' : ''}` : 'sm:col-span-3'}
            />
          ))}
        </Reveal>
      </div>
    </article>
  )
}

export default function Schools() {
  return (
    <section id="schools" className="relative isolate overflow-hidden bg-teal-deep py-20 text-paper md:py-28">
      <RaysArt at="88% 0%" className="opacity-[0.05]" />
      <div className="container-page">
        <SectionHeading
          index="07"
          label="Vedic Maths at schools"
          tone="light"
          title={
            <>
              Our programme <em>at schools</em>
            </>
          }
        />
        <div className="mt-12 grid gap-10">
          {schoolProgrammes.map((programme) => (
            <Programme key={programme.id} {...programme} />
          ))}
        </div>
      </div>
    </section>
  )
}
