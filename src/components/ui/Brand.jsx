/**
 * Math Hacks logo, cut from /public/assets/new-logo.jpeg onto a transparent background.
 * tone "light" is the version for dark backgrounds.
 */
export function Brand({ tone = 'dark', className = '' }) {
  return (
    <img
      src={`/assets/logo-${tone}.webp`}
      alt="Math Hacks — Smart way to success"
      width="900"
      height="240"
      className={`h-[3.25rem] w-auto shrink-0 ${className}`}
    />
  )
}
