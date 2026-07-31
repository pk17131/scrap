import Hero from '../components/Hero.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import ScrapCategories from '../components/ScrapCategories.jsx'
import StatsBand from '../components/StatsBand.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FAQ from '../components/FAQ.jsx'
import CTABand from '../components/CTABand.jsx'
import { scrapCategories } from '../data/scrapRates.js'
import { testimonials } from '../data/testimonials.js'
import { faqs } from '../data/faqs.js'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <HowItWorks />
      <ScrapCategories categories={scrapCategories} />
      <Testimonials items={testimonials} />
      <FAQ items={faqs} />
      <CTABand />
    </>
  )
}
