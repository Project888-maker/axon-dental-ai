import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import HowItWorks from '../components/HowItWorks'
import Trust from '../components/Trust'
import Services from '../components/Services'
import Results from '../components/Results'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="bg-brand-bg min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <Trust />
      <Services />
      <Results />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}