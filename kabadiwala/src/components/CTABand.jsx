import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

export default function CTABand() {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 pb-20">
      <ScrollReveal>
        <div className="bg-primary rounded-2xl px-8 py-14 md:px-16 md:py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grain pointer-events-none" />
          <h2 className="font-display font-bold text-3xl md:text-4xl text-paper max-w-xl mx-auto relative">
            That drawer of old wires isn't going to weigh itself.
          </h2>
          <p className="text-paper/70 mt-4 max-w-md mx-auto relative">
            Book a pickup in under a minute and get paid before the collector walks out your door.
          </p>
          <Link
            to="/book"
            className="mt-8 inline-flex items-center gap-2 bg-brass hover:bg-brass-light text-primary-dark font-semibold px-7 py-3.5 rounded transition-colors relative"
          >
            Book a Pickup <ArrowRight size={18} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  )
}
