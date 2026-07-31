import { ShieldCheck, Leaf, Handshake, Gauge } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal.jsx'
import CTABand from '../components/CTABand.jsx'

const values = [
  { icon: Gauge, title: 'Transparent weighing', desc: 'Every pickup is weighed on a calibrated digital scale, in front of you, against the published rate list.' },
  { icon: ShieldCheck, title: 'Verified collectors', desc: 'Every collector is background-checked, uniformed, and rated after each pickup by the household they visit.' },
  { icon: Leaf, title: 'Responsible recycling', desc: 'E-waste and appliances are routed through certified recyclers, never informal dismantling yards.' },
  { icon: Handshake, title: 'Fair to both sides', desc: "We publish city rates openly so neither the household nor the collector is guessing at what's fair." },
]

export default function About() {
  return (
    <div>
      <div className="max-w-4xl mx-auto px-5 md:px-8 py-16 text-center">
        <ScrollReveal>
          <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Our story</span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-ink mt-2">
            We formalised the neighbourhood kabadiwala.
          </h1>
          <p className="text-ink/60 mt-5 max-w-2xl mx-auto leading-relaxed">
            ScrapYaar started in 2026 with a simple observation: the local
            scrap dealer already does something genuinely useful — they just
            do it with a hand scale, no receipts, and rates that shift by the
            visit. We kept the doorstep visit and the human collector, and
            added a published rate list, a verified network, and instant
            digital payment on top.
          </p>
        </ScrollReveal>
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.07}>
              <div className="bg-surface border border-ink/8 rounded-lg p-6 h-full">
                <div className="w-11 h-11 rounded-full bg-primary/8 text-primary flex items-center justify-center mb-4">
                  <v.icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-base text-ink">{v.title}</h3>
                <p className="text-sm text-ink/55 mt-2 leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 md:px-8 py-14 grid sm:grid-cols-3 gap-8 text-center">
        {[
          ['2026', 'Founded in Ranchi, Jharkhand'],
          ['4', 'Cities live today'],
          ['100', 'Verified collectors'],
        ].map(([num, label]) => (
          <ScrollReveal key={label}>
            <p className="font-display font-bold text-4xl text-primary">{num}</p>
            <p className="text-sm text-ink/55 mt-1">{label}</p>
          </ScrollReveal>
        ))}
      </div>

      <CTABand />
    </div>
  )
}
