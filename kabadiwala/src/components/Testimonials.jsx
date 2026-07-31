import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

export default function Testimonials({ items }) {
  const [index, setIndex] = useState(0)
  const t = items[index]

  const go = (dir) => {
    setIndex((prev) => (prev + dir + items.length) % items.length)
  }

  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Word on the street</span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mt-2">
          What people got paid for.
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="mt-10 bg-surface border border-ink/8 rounded-xl p-8 md:p-12 relative">
          <Quote className="text-brass/40" size={36} />
          <p className="font-display text-xl md:text-2xl leading-snug text-ink mt-4 max-w-2xl">
            "{t.quote}"
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-ink">{t.name}</p>
              <p className="text-sm text-ink/50">{t.city}</p>
            </div>
            <span className="font-mono text-sm bg-primary/8 text-primary px-3 py-1 rounded-full">
              {t.kg} kg collected
            </span>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink/5 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center hover:bg-ink/5 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
            <div className="flex gap-1.5 ml-2">
              {items.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-primary' : 'w-1.5 bg-ink/15'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
