import { navLinks, onlineCourse } from '../../data/content'
import { Brand } from '../ui/Brand'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page">
        <div className="flex flex-col gap-8 py-12 xl:flex-row xl:items-center xl:justify-between">
          <div className="shrink-0">
            <a href="#top" className="inline-block" aria-label="Math Hacks — back to top">
              <Brand tone="light" />
            </a>
            <p className="mt-3 text-paper/80">{onlineCourse}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-x-8 gap-y-1 text-paper/85 sm:flex sm:flex-wrap xl:justify-end">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-block py-2 transition-colors hover:text-gold-bright">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t border-paper/15 py-6 text-sm text-paper/70 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>© {year} Math Hacks. Smart way to success.</p>
          <p>
            Online presence powered by{' '}
            <a href="https://samhub.in" target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold text-paper transition-colors hover:text-gold-bright">
              samhub.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
