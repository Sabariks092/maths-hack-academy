import { useEffect, useRef, useState } from 'react'

/**
 * Fades/slides children in the first time they scroll into view.
 * variant: 'up' (default) | 'left' | 'right' | 'zoom' | 'clip'
 */
export function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const node = ref.current
    if (!node || visible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [visible, Tag]) // a new tag means a new DOM node to watch

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

const buttonStyles = {
  ink: 'bg-ink text-paper hover:bg-ink-soft',
  gold: 'bg-gold-bright text-ink hover:bg-gold-soft',
  outline: 'border border-ink/40 text-ink hover:bg-ink hover:text-paper hover:border-ink',
  'outline-light': 'border border-paper/40 text-paper hover:bg-paper hover:text-ink hover:border-paper',
}

/** The site's one call-to-action style: solid block, gold shimmer sweep and a lift on hover. */
export function Button({ href, variant = 'ink', className = '', children }) {
  const solid = variant === 'ink' || variant === 'gold'
  return (
    <a
      href={href}
      className={`btn-shimmer group relative inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-3.5 text-sm font-semibold tracking-wide transition-[color,background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${solid ? 'shadow-[0_14px_30px_-14px_rgb(22_21_15/0.55)] hover:shadow-[0_18px_36px_-12px_rgb(200_145_42/0.6)]' : ''} ${buttonStyles[variant]} ${className}`}
    >
      <span className="relative">{children}</span>
      <Arrow className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}

export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  )
}

/** "01 — The method" style label with a hairline rule. */
export function SectionLabel({ index, label, tone = 'dark', className = '' }) {
  const light = tone === 'light'
  return (
    <div className={`flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] ${light ? 'text-paper/75' : 'text-muted'} ${className}`}>
      <span className={`font-display text-sm normal-case italic tracking-normal ${light ? 'text-gold-soft' : 'text-gold'}`}>{index}</span>
      <span className={`h-px w-10 ${light ? 'bg-paper/40' : 'bg-ink/25'}`} />
      <span>{label}</span>
    </div>
  )
}

/**
 * The one heading block every section uses: numbered label, handwritten
 * tagline, display title and an intro line, revealed in sequence.
 */
export function SectionHeading({ index, label, tagline, title, intro, tone = 'dark', align = 'left', className = '' }) {
  const light = tone === 'light'
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}>
      <Reveal variant="left">
        <SectionLabel index={index} label={label} tone={tone} className={center ? 'justify-center' : ''} />
      </Reveal>
      {tagline && (
        <Reveal delay={80}>
          <p className={`mt-7 inline-block -rotate-2 font-hand text-[1.8rem] leading-tight ${light ? 'text-gold-soft' : 'text-teal'}`}>
            {tagline}
          </p>
        </Reveal>
      )}
      <Reveal variant="clip" delay={140}>
        <h2
          className={`${tagline ? 'mt-3' : 'mt-7'} font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.04] font-light tracking-[-0.02em] text-balance [&_em]:italic ${light ? '[&_em]:text-gold-soft' : '[&_em]:text-gold'}`}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={220}>
        <span className={`heading-rule mt-6 block h-[3px] w-16 bg-gradient-to-r from-gold to-gold-bright ${center ? 'mx-auto' : ''}`} />
        {intro && (
          <p className={`mt-6 max-w-xl text-[1.05rem] leading-relaxed ${center ? 'mx-auto' : ''} ${light ? 'text-paper/80' : 'text-ink-soft'}`}>
            {intro}
          </p>
        )}
      </Reveal>
    </div>
  )
}

/** Hand-painted gold brush stroke, echoing the poster headlines. */
export function Brush({ className = '', color = 'var(--color-gold-bright)' }) {
  return (
    <svg viewBox="0 0 400 64" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        fill={color}
        d="M8 20c38-9 92-11 148-12 66-2 132-2 196 2 18 1 32 3 42 6l-6 7 4 8c-2 6-8 10-6 15 2 4-10 7-30 8-70 3-140 4-210 5-48 1-96 2-136-1-8-1-10-6-6-11-5-4-6-9 0-13-6-6-4-11 4-14z"
      />
      <path fill={color} opacity=".55" d="M30 52c80 4 190 3 300-1 20-1 34 0 40 3-90 6-230 8-340 3z" />
    </svg>
  )
}

/** Small diamond, the inner motif of the logo, used as a separator. */
export function Diamond({ className = '' }) {
  return <span aria-hidden="true" className={`inline-block h-2 w-2 rotate-45 bg-gold ${className}`} />
}
