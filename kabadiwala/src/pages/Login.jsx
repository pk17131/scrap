import { useState } from 'react'
import { Recycle, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [showPass, setShowPass] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (mode === 'signup' && !form.name.trim()) errs.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.'
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.'
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSuccess(true)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <span className="w-12 h-12 rounded-full bg-primary text-brass flex items-center justify-center">
            <Recycle size={22} strokeWidth={2.5} />
          </span>
          <h1 className="font-display font-bold text-2xl text-ink mt-4">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-sm text-ink/55 mt-1">
            {mode === 'login' ? 'Log in to track and manage pickups.' : 'Book pickups faster with a saved address.'}
          </p>
        </div>

        <div className="bg-surface border border-ink/8 rounded-xl p-6 md:p-8">
          <div className="flex bg-paper rounded-lg p-1 mb-6">
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setSuccess(false); setErrors({}) }}
                className={`flex-1 text-sm font-medium py-2 rounded-md capitalize transition-colors ${
                  mode === m ? 'bg-surface text-primary shadow-sm' : 'text-ink/50'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {success ? (
            <div className="text-center py-6">
              <p className="font-display font-semibold text-lg text-primary">
                {mode === 'login' ? "You're logged in!" : 'Account created!'}
              </p>
              <p className="text-sm text-ink/55 mt-2">This is a UI demo — no account has actually been created.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {mode === 'signup' && (
                <label className="block">
                  <span className="text-sm font-medium text-ink">Full name</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="mt-1.5 w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 text-sm focus:border-primary outline-none"
                  />
                  {errors.name && <p className="text-rust text-xs mt-1">{errors.name}</p>}
                </label>
              )}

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
                <span className="text-sm font-medium text-ink">Password</span>
                <div className="relative mt-1.5">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    className="w-full bg-paper border border-ink/15 rounded-lg px-4 py-2.5 pr-10 text-sm focus:border-primary outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-rust text-xs mt-1">{errors.password}</p>}
              </label>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-light text-white font-semibold px-6 py-3 rounded transition-colors mt-2"
              >
                {mode === 'login' ? 'Log in' : 'Create account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
