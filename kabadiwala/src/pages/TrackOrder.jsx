import { useState } from 'react'
import { Search, CheckCircle2, Circle, Truck, Scale3D, Wallet, CalendarCheck } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal.jsx'

const stages = [
  { key: 'confirmed', label: 'Booking confirmed', icon: CalendarCheck },
  { key: 'enroute', label: 'Collector en route', icon: Truck },
  { key: 'weighing', label: 'Weighing in progress', icon: Scale3D },
  { key: 'paid', label: 'Payment settled', icon: Wallet },
]

export default function TrackOrder() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)

  const search = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    // Demo logic: any ID starting with SY- resolves to a mock in-progress order
    if (/^SY-\d{6}$/i.test(input.trim())) {
      const seed = parseInt(input.replace(/\D/g, ''), 10)
      const stageIndex = seed % 4
      setResult({ id: input.trim().toUpperCase(), stageIndex })
      setNotFound(false)
    } else {
      setResult(null)
      setNotFound(true)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-14">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Track pickup</span>
        <h1 className="font-display font-bold text-4xl text-ink mt-2">Where's my collector?</h1>
        <p className="text-ink/60 mt-3">
          Enter the booking ID you received after scheduling — it looks like SY-482913.
        </p>
      </ScrollReveal>

      <form onSubmit={search} className="mt-8 flex gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="SY-482913"
            className="w-full bg-surface border border-ink/15 rounded-lg pl-10 pr-4 py-3 text-sm focus:border-primary outline-none font-mono"
          />
        </div>
        <button
          type="submit"
          className="bg-primary text-white font-semibold px-6 py-3 rounded hover:bg-primary-light transition-colors"
        >
          Track
        </button>
      </form>

      {notFound && (
        <p className="mt-4 text-sm text-rust">
          Couldn't find that booking. Double-check the ID format: SY- followed by 6 digits.
        </p>
      )}

      {result && (
        <div className="mt-10 bg-surface border border-ink/8 rounded-xl p-6 md:p-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-muted">Booking {result.id}</span>
            <span className="font-mono text-xs bg-primary/8 text-primary px-3 py-1 rounded-full">
              {stages[result.stageIndex].label}
            </span>
          </div>

          <div className="mt-8 space-y-6">
            {stages.map((s, i) => {
              const done = i <= result.stageIndex
              const Icon = s.icon
              return (
                <div key={s.key} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        done ? 'bg-primary text-white' : 'bg-ink/8 text-ink/35'
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    {i < stages.length - 1 && (
                      <span className={`w-px flex-1 min-h-[24px] mt-1 ${done ? 'bg-primary/40' : 'bg-ink/10'}`} />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className={`font-medium text-sm ${done ? 'text-ink' : 'text-ink/40'}`}>{s.label}</p>
                    {i === result.stageIndex && (
                      <p className="text-xs text-primary mt-0.5">In progress now</p>
                    )}
                  </div>
                  <span className="ml-auto mt-1.5">
                    {done ? (
                      <CheckCircle2 size={16} className="text-primary" />
                    ) : (
                      <Circle size={16} className="text-ink/15" />
                    )}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
