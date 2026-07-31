import { useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import { scrapCategories } from '../data/scrapRates.js'
import ScrollReveal from '../components/ScrollReveal.jsx'

const slots = ['9:00–10:00 AM', '11:00–12:00 PM', '2:00–3:00 PM', '4:00–5:00 PM', '6:00–7:00 PM']

const emptyForm = {
  categories: [],
  weight: '',
  name: '',
  phone: '',
  address: '',
  pincode: '',
  date: '',
  slot: '',
  payment: 'cash',
}

function validateStep(step, form) {
  const errors = {}
  if (step === 0) {
    if (form.categories.length === 0) errors.categories = 'Pick at least one scrap category.'
  }
  if (step === 1) {
    if (!form.name.trim()) errors.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(form.phone)) errors.phone = 'Enter a valid 10-digit mobile number.'
    if (!form.address.trim()) errors.address = 'Enter your pickup address.'
    if (!/^\d{6}$/.test(form.pincode)) errors.pincode = 'Enter a valid 6-digit pincode.'
  }
  if (step === 2) {
    if (!form.date) errors.date = 'Choose a pickup date.'
    if (!form.slot) errors.slot = 'Choose a time slot.'
  }
  return errors
}

export default function BookPickup() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [ticketId, setTicketId] = useState('')

  const steps = ['Scrap details', 'Contact & address', 'Schedule', 'Review']

  const update = (patch) => setForm((f) => ({ ...f, ...patch }))

  const toggleCategory = (id) => {
    update({
      categories: form.categories.includes(id)
        ? form.categories.filter((c) => c !== id)
        : [...form.categories, id],
    })
  }

  const next = () => {
    const errs = validateStep(step, form)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  const back = () => setStep((s) => Math.max(s - 1, 0))

  const submit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1100))
    setTicketId('SY-' + Math.floor(100000 + Math.random() * 900000))
    setSubmitting(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <CheckCircle2 size={56} className="text-primary mx-auto" />
        <h1 className="font-display font-bold text-3xl text-ink mt-6">Pickup booked!</h1>
        <p className="text-ink/60 mt-2">
          Your collector will arrive on <strong>{form.date}</strong> in the{' '}
          <strong>{form.slot}</strong> slot.
        </p>
        <div className="ticket mt-8 px-6 py-6 text-left">
          <p className="font-mono text-[11px] text-muted">BOOKING ID</p>
          <p className="font-display font-bold text-xl text-primary">{ticketId}</p>
          <div className="mt-3 border-t border-dashed border-ink/15 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-ink/70">Categories</span><span>{form.categories.length}</span></div>
            <div className="flex justify-between"><span className="text-ink/70">Est. weight</span><span>{form.weight || '—'} kg</span></div>
            <div className="flex justify-between"><span className="text-ink/70">Payment mode</span><span className="capitalize">{form.payment}</span></div>
          </div>
        </div>
        <p className="text-xs text-muted mt-6 font-mono">
          Track this booking any time from the "Track Pickup" page using {ticketId}
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-14">
      <ScrollReveal>
        <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Book a pickup</span>
        <h1 className="font-display font-bold text-4xl text-ink mt-2">Get your scrap weighed.</h1>
      </ScrollReveal>

      {/* Progress */}
      <div className="mt-8 flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? 'bg-primary' : 'bg-ink/10'}`} />
            <span className={`text-xs mt-1.5 hidden sm:block ${i === step ? 'text-ink font-medium' : 'text-ink/40'}`}>
              {label}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="mt-10 bg-surface border border-ink/8 rounded-xl p-6 md:p-8">
        {step === 0 && (
          <div>
            <h2 className="font-display font-semibold text-xl text-ink">What are you clearing out?</h2>
            <p className="text-sm text-ink/55 mt-1">Select every category that applies.</p>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {scrapCategories.map((cat) => {
                const active = form.categories.includes(cat.id)
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className={`text-left border rounded-lg px-4 py-3 transition-colors ${
                      active ? 'border-primary bg-primary/6' : 'border-ink/12 hover:border-ink/25'
                    }`}
                    aria-pressed={active}
                  >
                    <span className="font-medium text-sm text-ink">{cat.name}</span>
                    <span className="block text-xs text-ink/50 mt-0.5">{cat.items.length} items</span>
                  </button>
                )
              })}
            </div>
            {errors.categories && <p className="text-rust text-sm mt-3">{errors.categories}</p>}

            <label className="block mt-6">
              <span className="text-sm font-medium text-ink">Estimated total weight (kg)</span>
              <input
                type="number"
                min="0"
                value={form.weight}
                onChange={(e) => update({ weight: e.target.value })}
                placeholder="e.g. 25"
                className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
              />
              <span className="text-xs text-ink/45">A rough guess is fine — we weigh it exactly on arrival.</span>
            </label>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-display font-semibold text-xl text-ink">Where should we collect it?</h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-4">
              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-ink">Full name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update({ name: e.target.value })}
                  className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
                />
                {errors.name && <p className="text-rust text-xs mt-1">{errors.name}</p>}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-ink">Mobile number</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update({ phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  placeholder="98765 43210"
                  className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
                />
                {errors.phone && <p className="text-rust text-xs mt-1">{errors.phone}</p>}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-ink">Pincode</span>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => update({ pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                  placeholder="400001"
                  className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
                />
                {errors.pincode && <p className="text-rust text-xs mt-1">{errors.pincode}</p>}
              </label>

              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-ink">Address</span>
                <textarea
                  value={form.address}
                  onChange={(e) => update({ address: e.target.value })}
                  rows={3}
                  placeholder="Flat / house no., street, landmark"
                  className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none resize-none"
                />
                {errors.address && <p className="text-rust text-xs mt-1">{errors.address}</p>}
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display font-semibold text-xl text-ink">When works for you?</h2>
            <label className="block mt-5">
              <span className="text-sm font-medium text-ink">Pickup date</span>
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => update({ date: e.target.value })}
                className="mt-1.5 w-full sm:w-64 bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
              />
              {errors.date && <p className="text-rust text-xs mt-1">{errors.date}</p>}
            </label>

            <div className="mt-5">
              <span className="text-sm font-medium text-ink">Time slot</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {slots.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => update({ slot: s })}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                      form.slot === s ? 'border-primary bg-primary/8 text-primary' : 'border-ink/15 text-ink/70 hover:border-ink/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.slot && <p className="text-rust text-xs mt-1">{errors.slot}</p>}
            </div>

            <div className="mt-6">
              <span className="text-sm font-medium text-ink">Payment mode</span>
              <div className="mt-2 flex gap-3">
                {['cash', 'upi'].map((mode) => (
                  <button
                    type="button"
                    key={mode}
                    onClick={() => update({ payment: mode })}
                    className={`px-4 py-2 rounded-lg text-sm border capitalize transition-colors ${
                      form.payment === mode ? 'border-primary bg-primary/8 text-primary' : 'border-ink/15 text-ink/70'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display font-semibold text-xl text-ink">Review your booking</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Categories</span>
                <span className="text-right">{form.categories.map((id) => scrapCategories.find((c) => c.id === id)?.name).join(', ')}</span>
              </div>
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Est. weight</span>
                <span>{form.weight || '—'} kg</span>
              </div>
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Name</span>
                <span>{form.name}</span>
              </div>
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Phone</span>
                <span>{form.phone}</span>
              </div>
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Address</span>
                <span className="text-right max-w-[60%]">{form.address}, {form.pincode}</span>
              </div>
              <div className="flex justify-between border-b border-ink/8 pb-2">
                <span className="text-ink/55">Schedule</span>
                <span>{form.date}, {form.slot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/55">Payment</span>
                <span className="capitalize">{form.payment}</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className={`inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded ${
              step === 0 ? 'opacity-0 pointer-events-none' : 'text-ink/70 hover:text-ink'
            }`}
          >
            <ChevronLeft size={16} /> Back
          </button>

          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-1.5 bg-primary text-white font-semibold px-6 py-2.5 rounded hover:bg-primary-light transition-colors"
            >
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-rust text-white font-semibold px-6 py-2.5 rounded hover:bg-rust-dark transition-colors disabled:opacity-70"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              {submitting ? 'Booking…' : 'Confirm booking'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
