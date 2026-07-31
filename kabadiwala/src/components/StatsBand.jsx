import ScrollReveal from './ScrollReveal.jsx'

const stats = [
  { value: '4', label: 'Cities served' },
  { value: '200', label: 'Pickups completed' },
  { value: '20 min', label: 'Avg. arrival window' },
  { value: '4.7 / 5', label: 'Average rating' },
]

export default function StatsBand() {
  return (
    <section className="border-y border-ink/10 bg-surface">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <ScrollReveal key={s.label} delay={i * 0.06} y={12}>
            <div className="text-center md:text-left">
              <p className="font-display font-bold text-3xl md:text-4xl text-primary">{s.value}</p>
              <p className="text-sm text-ink/55 mt-1">{s.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
