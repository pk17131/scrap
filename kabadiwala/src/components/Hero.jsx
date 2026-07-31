import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Scale } from 'lucide-react'

function useCountUp(target, duration = 1400, start = false) {
  const [value, setValue] = useState(0)
  const raf = useRef()

  useEffect(() => {
    if (!start) return
    const t0 = performance.now()
    const tick = (t) => {
      const progress = Math.min((t - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [start, target, duration])

  return value
}

export default function Hero() {
  const [started, setStarted] = useState(false)
  useEffect(() => setStarted(true), [])
  const kg = useCountUp(48213, 1600, started)

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block font-mono text-xs tracking-wider text-primary bg-primary/8 px-3 py-1 rounded-full mb-5">
            NOW IN 4 CITIES
          </span>
          <h1 className="font-display font-bold text-[2.5rem] leading-[1.05] md:text-6xl text-ink">
            Your scrap,
            <br />
            <span className="text-primary">weighed fair.</span>
            <br />
            Paid on the spot.
          </h1>
          <p className="mt-6 text-base md:text-lg text-ink/65 max-w-md leading-relaxed">
            Book a doorstep pickup for paper, metal, plastic, e-waste and old
            appliances. See the published rate before anyone knocks — get
            paid the moment it's weighed.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 bg-rust hover:bg-rust-dark text-white font-semibold px-6 py-3.5 rounded transition-colors"
            >
              Book a Pickup
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/rates"
              className="inline-flex items-center gap-2 text-primary font-semibold px-2 py-3.5 hover:underline"
            >
              See today's rates
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-2 font-mono text-sm text-muted">
            <Scale size={16} className="text-brass-dark" />
            <span className="tabular-nums text-ink font-medium">{kg.toLocaleString('en-IN')}</span>
            <span>kg collected this month, city-wide</span>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -10 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="ticket w-72 px-6 py-6 stamp-rotate"
          >
            <p className="font-mono text-[11px] tracking-wider text-muted">PICKUP RECEIPT</p>
            <p className="font-display font-bold text-2xl text-primary mt-1">₹1,240</p>
            <div className="mt-3 border-t border-dashed border-ink/15 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-ink/70">Copper wire</span><span className="font-mono">6.4 kg</span></div>
              <div className="flex justify-between"><span className="text-ink/70">Old newspapers</span><span className="font-mono">22 kg</span></div>
              <div className="flex justify-between"><span className="text-ink/70">Iron scrap</span><span className="font-mono">9 kg</span></div>
            </div>
            <p className="font-mono text-[10px] text-muted mt-4">PAID VIA UPI · INSTANT</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 6 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="ticket w-48 px-4 py-4 absolute -bottom-6 -left-4 md:left-8 hidden sm:block"
          >
            <p className="font-mono text-[10px] text-muted">SLOT CONFIRMED</p>
            <p className="font-display font-semibold text-sm text-primary mt-1">Today, 4:00–5:00 PM</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
