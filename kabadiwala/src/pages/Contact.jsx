import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.'
    if (!form.message.trim()) errs.message = 'Write a short message.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-2 gap-14">
      <div>
        <ScrollReveal>
          <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Get in touch</span>
          <h1 className="font-display font-bold text-4xl text-ink mt-2">Talk to us</h1>
          <p className="text-ink/60 mt-4 max-w-md leading-relaxed">
            Questions about a booking, a bulk office pickup, or a partnership?
            Reach us directly or drop a message.
          </p>
        </ScrollReveal>

        <div className="mt-8 space-y-5">
          {[
            [Phone, '6203979069', 'Mon–Sat, 9am–7pm'],
            [Mail, 'yourlovingprem@gmail.com', 'We reply within one business day'],
            [MapPin, 'Serving in jharkhand', 'We pick up from your doorstep'],
            [Clock, 'Pickup windows', '9 AM – 7 PM, seven days a week'],
          ].map(([Icon, main, sub], i) => (
            <ScrollReveal key={main} delay={i * 0.06}>
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-primary/8 text-primary flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="font-medium text-ink text-sm">{main}</p>
                  <p className="text-xs text-ink/50 mt-0.5">{sub}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ScrollReveal delay={0.1}>
        {sent ? (
          <div className="bg-surface border border-ink/8 rounded-xl p-8 text-center h-full flex flex-col items-center justify-center">
            <CheckCircle2 size={44} className="text-primary" />
            <h2 className="font-display font-semibold text-xl text-ink mt-4">Message sent</h2>
            <p className="text-sm text-ink/55 mt-2">We'll get back to you at {form.email} shortly.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="bg-surface border border-ink/8 rounded-xl p-6 md:p-8 space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-ink">Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
              />
              {errors.name && <p className="text-rust text-xs mt-1">{errors.name}</p>}
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ink">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
              />
              {errors.email && <p className="text-rust text-xs mt-1">{errors.email}</p>}
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ink">Message</span>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none resize-none"
              />
              {errors.message && <p className="text-rust text-xs mt-1">{errors.message}</p>}
            </label>
            <button
              type="submit"
              className="w-full bg-rust hover:bg-rust-dark text-white font-semibold px-6 py-3 rounded transition-colors"
            >
              Send message
            </button>
          </form>
        )}
      </ScrollReveal>
    </div>
  )
}
