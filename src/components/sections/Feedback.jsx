import { useRef } from 'react'
import { feedbackVideos, studentFeedback } from '../../data/content'
import { Reveal, SectionHeading } from '../ui/primitives'
import { QuotesArt } from '../ui/SectionArt'
import VideoCard from '../ui/VideoCard'

const CLOUDINARY = 'https://res.cloudinary.com/a5soupbf/video/upload'
// Cloudinary serves a 540px copy: the originals are 58 MB and 103 MB.
const videoSrc = (id) => `${CLOUDINARY}/c_limit,w_540,q_auto,vc_h264/${id}.mp4`
const posterSrc = (id) => `${CLOUDINARY}/so_8,c_limit,w_540,q_auto/${id}.jpg`

// Until real quotes are added, the dev server shows marked samples and the live site shows only the videos.
const samples = Array.from({ length: 9 }, (_, i) => ({
  text: `Sample card ${i + 1}. Replace with real student feedback.${i % 2 ? ' Longer feedback makes a taller card, like this one.' : ''}`,
  name: 'Student name',
  detail: 'Grade',
}))
const quotes = studentFeedback.length ? studentFeedback : import.meta.env.DEV ? samples : []

const MIN_CARDS = 5 // enough to overfill the column, so the loop never shows a gap

function Column({ items, reverse = false, className = '' }) {
  if (!items.length) return null
  const filled = Array.from({ length: Math.max(MIN_CARDS, items.length) }, (_, i) => items[i % items.length])
  return (
    <div className={`feedback-column h-full min-w-0 overflow-hidden ${className}`}>
      <ul className={`animate-scroll-y ${reverse ? '[animation-direction:reverse]' : ''}`} style={{ animationDuration: `${filled.length * 7}s` }}>
        {[...filled, ...filled].map((q, i) => (
          <li key={i} aria-hidden={i >= items.length || undefined} className="pb-4">
            <figure className="border border-ink/10 bg-[#fffcf3] p-5">
              <span aria-hidden="true" className="block h-6 font-display text-5xl leading-none text-gold">“</span>
              <blockquote className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{q.text}</blockquote>
              <figcaption className="mt-4 border-t border-ink/10 pt-3">
                <span className="block font-display text-lg leading-tight">{q.name}</span>
                {q.detail && <span className="block text-xs text-muted">{q.detail}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Feedback() {
  const grid = useRef(null)
  const hasQuotes = quotes.length > 0

  // only one video talks at a time
  const pauseOthers = (e) => {
    for (const video of grid.current.querySelectorAll('video')) if (video !== e.currentTarget) video.pause()
  }

  return (
    <section id="feedback" className="relative isolate py-24 md:py-32">
      <QuotesArt />
      <div className="container-page">
        <SectionHeading
          index="07"
          label="Student reviews"
          align="center"
          title={
            <>
              Students <em>Feedback</em>
            </>
          }
        />

        <div
          ref={grid}
          className={`mt-14 grid items-center gap-x-12 gap-y-12 xl:gap-x-16 ${hasQuotes ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : ''}`}
        >
          <Reveal className={`grid grid-cols-2 gap-4 sm:gap-6 ${hasQuotes ? 'max-lg:mx-auto max-lg:max-w-xl' : 'mx-auto w-full max-w-2xl'}`}>
            {feedbackVideos.map(({ id, name, detail }, i) => (
              <VideoCard
                key={id}
                src={videoSrc(id)}
                poster={posterSrc(id)}
                name={name}
                detail={detail}
                onPlay={pauseOthers}
                className={i % 2 ? 'mt-10 rotate-[1.5deg]' : 'mb-10 -rotate-[1.5deg]'}
              />
            ))}
          </Reveal>
          {hasQuotes && (
            <Reveal delay={120} className="feedback-wall h-[34rem] xl:h-[38rem]">
              <Column items={quotes} className="sm:hidden" />
              <div className="hidden h-full grid-cols-3 gap-4 sm:grid">
                {[0, 1, 2].map((col) => (
                  <Column key={col} items={quotes.filter((_, i) => i % 3 === col)} reverse={col === 1} />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
