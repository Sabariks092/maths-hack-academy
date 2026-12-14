import { sums, tickerPhrases } from '../../data/content'
import { Diamond } from '../ui/primitives'

export default function Ticker() {
  // interleave the poster sums with the short promises
  const items = tickerPhrases.flatMap((phrase, i) => [
    { kind: 'sum', text: sums[i % sums.length] },
    { kind: 'word', text: phrase },
  ])
  const loop = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-5 text-paper" aria-label={tickerPhrases.join('. ')}>
      <ul className="animate-marquee flex w-max items-center gap-10 pr-10" aria-hidden="true">
        {loop.map((item, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap">
            {item.kind === 'sum' ? (
              <span className="font-hand text-[1.9rem] leading-none text-gold-bright">{item.text}</span>
            ) : (
              <span className="font-display text-2xl font-light italic">{item.text}</span>
            )}
            <Diamond />
          </li>
        ))}
      </ul>
    </div>
  )
}
