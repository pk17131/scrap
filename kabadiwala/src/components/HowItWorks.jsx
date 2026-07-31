import { CalendarCheck, Truck, Scale3D, Wallet } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const steps = [
  {
    icon: CalendarCheck,
    title: 'Book a slot',
    desc: 'Pick your scrap categories, rough quantity, and a pickup window that suits you — takes under a minute.',
  },
  {
    icon: Truck,
    title: 'Collector arrives',
    desc: 'A verified collector reaches your doorstep in the chosen slot, with a digital weighing scale in hand.',
  },
  {
    icon: Scale3D,
    title: 'Weighed in front of you',
    desc: 'Every item is weighed on the spot and matched against the published rate list — nothing hidden.',
  },
  {
    icon: Wallet,
    title: 'Get paid instantly',
    desc: 'Choose cash or UPI. Payment lands the moment the ticket is settled, before the collector leaves.',
  },
]

export default function HowItWorks() {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">The process</span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mt-2 max-w-lg">
          Four steps, one visit.
        </h2>
      </ScrollReveal>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * 0.08}>
            <div className="h-full bg-surface border border-ink/8 rounded-lg p-6 hover:border-brass/40 transition-colors">
              <div className="w-11 h-11 rounded-full bg-primary/8 text-primary flex items-center justify-center mb-5">
                <step.icon size={20} />
              </div>
              <span className="font-mono text-xs text-muted">Step {i + 1}</span>
              <h3 className="font-display font-semibold text-lg text-ink mt-1">{step.title}</h3>
              <p className="text-sm text-ink/60 mt-2 leading-relaxed">{step.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
