import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import RateTicket from '../components/RateTicket.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'
import { scrapCategories } from '../data/scrapRates.js'

const cities = ['Bokaro', 'Dhanbad', 'Ranchi', 'Jamshedpur', ]

export default function RateList() {
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('Bokaro')

  const filtered = useMemo(() => {
    if (!query.trim()) return scrapCategories
    const q = query.toLowerCase()
    return scrapCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (it) => it.label.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0 || cat.name.toLowerCase().includes(q))
  }, [query])

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-14">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Published rates</span>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-ink mt-2">Today's rate list</h1>
        <p className="text-ink/60 mt-3 max-w-xl">
          These are the rates our collectors are working to right now. Your
          final ticket may vary slightly with material condition and city.
        </p>
      </ScrollReveal>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search an item — e.g. copper, cardboard, laptop"
            className="w-full bg-surface border border-ink/15 rounded-lg pl-10 pr-4 py-3 text-sm focus:border-primary outline-none"
          />
        </div>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-surface border border-ink/15 rounded-lg px-4 py-3 text-sm focus:border-primary outline-none"
          aria-label="Select city"
        >
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-muted font-mono mt-3">
        Showing rates for {city} · updated today
      </p>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center text-ink/50">
          <p className="font-display text-xl">No item matches "{query}".</p>
          <p className="text-sm mt-2">Try a broader term, or check the category name instead.</p>
        </div>
      ) : (
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((cat, i) => (
            <ScrollReveal key={cat.id} delay={i * 0.05}>
              <RateTicket category={cat} />
            </ScrollReveal>
          ))}
        </div>
      )}
    </div>
  )
}
