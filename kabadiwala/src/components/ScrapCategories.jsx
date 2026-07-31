import { Link } from 'react-router-dom'
import { Newspaper, Cog, Recycle, Cpu, Refrigerator, GlassWater, ArrowUpRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const icons = {
  paper: Newspaper,
  metal: Cog,
  plastic: Recycle,
  ewaste: Cpu,
  appliances: Refrigerator,
  glass: GlassWater,
}

export default function ScrapCategories({ categories }) {
  return (
    <section className="bg-primary/5">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">What we collect</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mt-2">
                Six categories, published rates.
              </h2>
            </div>
            <Link to="/rates" className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:underline">
              View full rate list <ArrowUpRight size={16} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => {
            const Icon = icons[cat.id] || Recycle
            const topRate = Math.max(...cat.items.map((it) => it.rate))
            return (
              <ScrollReveal key={cat.id} delay={i * 0.06}>
                <Link
                  to="/rates"
                  className="block bg-surface rounded-lg p-6 border border-ink/8 hover:shadow-ticket transition-shadow h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-brass/15 text-brass-dark flex items-center justify-center">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-xs text-muted">#{cat.ticketNo}</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ink mt-4">{cat.name}</h3>
                  <p className="text-sm text-ink/55 mt-1">{cat.items.length} items priced</p>
                  <p className="font-mono text-sm text-primary mt-3">
                    up to ₹{topRate.toLocaleString('en-IN')}/{cat.unit.split(' ')[0]}
                  </p>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
