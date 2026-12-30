import Audience from './components/sections/Audience'
import Benefits from './components/sections/Benefits'
import Challenge from './components/sections/Challenge'
import ClosingCta from './components/sections/ClosingCta'
import Compare from './components/sections/Compare'
import Course from './components/sections/Course'
import Feedback from './components/sections/Feedback'
import Footer from './components/sections/Footer'
import Header from './components/sections/Header'
import Hero from './components/sections/Hero'
import Method from './components/sections/Method'
import Schools from './components/sections/Schools'
import Ticker from './components/sections/Ticker'
import Trainer from './components/sections/Trainer'
import World from './components/sections/World'
import CertificateBadge from './components/ui/CertificateBadge'
import { DemoBand, DemoBar } from './components/ui/Demo'

function App() {
  return (
    <div className="paper-grain overflow-x-clip">
      <a
        href="#method"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <DemoBar />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Method />
        <Benefits />
        <Audience />
        {/* <DemoBand /> */}

        {/* <Compare /> */}
        <Course />
        <World />
        <Trainer />
        <Schools />
        <Feedback />
        <Challenge />
        <ClosingCta />
      </main>
      <Footer />
      <CertificateBadge />
    </div>
  )
}

export default App
