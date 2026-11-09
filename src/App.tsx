import About from './components/About.tsx'
import Studio from './components/Studio.tsx'
import Hero from './components/Hero.tsx'
import HowItWorks from './components/HowItWorks.tsx'
import Tiers from './components/Tiers.tsx'
import DemoShowcase from './components/DemoShowcase.tsx'
import Faq from './components/Faq.tsx'
import Contact from './components/Contact.tsx'
import Footer from './components/Footer.tsx'

export default function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/about') return <About />
  return (
    <div id="top" className="min-h-screen bg-ivory font-body text-ink">
      <Hero />
      <main>
        <Studio />
        <HowItWorks />
        <Tiers />
        <DemoShowcase />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
