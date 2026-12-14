import Audience from './components/sections/Audience'
import Benefits from './components/sections/Benefits'
import Challenge from './components/sections/Challenge'
import ClosingCta from './components/sections/ClosingCta'
import Compare from './components/sections/Compare'
import Course from './components/sections/Course'
import Footer from './components/sections/Footer'
import Header from './components/sections/Header'
import Hero from './components/sections/Hero'
import Method from './components/sections/Method'
import Ticker from './components/sections/Ticker'
import Trainer from './components/sections/Trainer'
import World from './components/sections/World'

function App() {
  return (
    <div className="paper-grain">
      <a
        href="#method"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <a
        href="/register/"
        className="group block bg-gold-bright px-4 py-2.5 text-center text-[0.8rem] font-semibold text-ink sm:text-sm"
      >
        <span className="mr-2">★</span>
        Learn Vedic Maths in just <span className="font-bold underline decoration-2 underline-offset-2">24 hours</span>
        <span className="hidden sm:inline"> — master all levels in the shortest time.</span>
        <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
      </a>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Method />
        <Benefits />
        <Challenge />
        <Compare />
        <Course />
        <World />
        <Audience />
        <Trainer />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  )
}

export default App
