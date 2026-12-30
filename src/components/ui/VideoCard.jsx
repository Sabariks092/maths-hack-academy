import { useRef, useState } from 'react'

// only one video on the page talks at a time
const pauseOthers = (e) => {
  for (const video of document.querySelectorAll('video')) if (video !== e.currentTarget) video.pause()
}

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Portrait video in a photo-print frame: gold play button, tap to pause, slim seek bar. No browser player. */
export default function VideoCard({ src, poster, name, detail, label = `${name}'s video feedback`, className = '' }) {
  const ref = useRef(null)
  const [state, setState] = useState('idle') // idle | loading | playing | paused
  const [time, setTime] = useState({ now: 0, total: 0 })
  const running = state === 'playing' || state === 'loading'

  const toggle = () => {
    const video = ref.current
    if (!video.paused) return video.pause()
    setState('loading')
    video.play().catch(() => setState('paused')) // blocked or offline: the play button comes back
  }
  const track = (e) => setTime({ now: e.target.currentTime, total: e.target.duration || 0 })
  const finish = () => {
    ref.current.load() // brings the poster back
    setState('idle')
    setTime({ now: 0, total: 0 })
  }

  return (
    <figure className={`bg-[#fffcf3] p-2.5 pb-4 shadow-[0_28px_50px_-28px_rgb(22_21_15/0.55)] ring-1 ring-ink/10 sm:p-3 ${className}`}>
      <div className="relative overflow-hidden bg-ink">
        <video
          ref={ref}
          src={src}
          poster={poster}
          playsInline
          preload="none"
          onPlay={pauseOthers}
          onPlaying={() => setState('playing')}
          onWaiting={() => setState('loading')}
          onPause={() => setState('paused')}
          onTimeUpdate={track}
          onEnded={finish}
          className="block aspect-[9/16] w-full object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={`${running ? 'Pause' : 'Play'} ${label}`}
          className="group absolute inset-0 grid place-items-end justify-center pb-12 sm:pb-14 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-gold-bright"
        >
          <span
            className={`relative grid h-16 w-16 place-items-center rounded-full bg-gold-bright text-ink shadow-[0_10px_30px_rgb(22_21_15/0.45)] transition duration-300 group-hover:scale-110 sm:h-20 sm:w-20 ${
              state === 'playing' ? 'scale-75 opacity-0' : ''
            }`}
          >
            {state === 'idle' && (
              <span className="absolute inset-0 animate-ping rounded-full border-2 border-gold-bright [animation-duration:2.2s] motion-reduce:hidden" />
            )}
            {state === 'loading' ? (
              <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-ink/25 border-t-ink" />
            ) : (
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true">
                <path d="M6 3.8v16.4c0 .8.9 1.3 1.6.9l13-8.2c.6-.4.6-1.4 0-1.8l-13-8.2C6.9 2.5 6 3 6 3.8z" />
              </svg>
            )}
          </span>
        </button>
        {time.total > 0 && (
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-ink/70 px-2.5 text-xs text-paper">
            <input
              type="range"
              min="0"
              max={time.total}
              step="0.1"
              value={time.now}
              onChange={(e) => {
                ref.current.currentTime = e.target.value
                setTime((t) => ({ ...t, now: Number(e.target.value) }))
              }}
              aria-label={`Position in ${label}`}
              aria-valuetext={`${clock(time.now)} of ${clock(time.total)}`}
              className="h-9 min-w-0 flex-1 cursor-pointer accent-gold-bright"
            />
            <span className="tabular-nums">{clock(time.total - time.now)}</span>
          </div>
        )}
      </div>
      <figcaption className="px-1 pt-3">
        <span className="block font-hand text-[1.9rem] leading-none text-teal-deep">{name}</span>
        <span className="mt-1 block text-sm text-muted">{detail}</span>
      </figcaption>
    </figure>
  )
}
