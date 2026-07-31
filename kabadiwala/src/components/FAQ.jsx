import { useState } from 'react'
import { Plus } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

export default function FAQ({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <section className="max-w-3xl mx-auto px-5 md:px-8 py-20">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Common questions</span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mt-2">
          Before you book.
        </h2>
      </ScrollReveal>

      <div className="mt-10 divide-y divide-ink/10 border-t border-b border-ink/10">
        {items.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display font-semibold text-base md:text-lg text-ink">{item.q}</span>
                <Plus
                  size={20}
                  className={`shrink-0 text-brass-dark transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                />
              </button>
              <div
                className="grid transition-all duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="text-sm text-ink/60 leading-relaxed pb-5 pr-8">{item.a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
