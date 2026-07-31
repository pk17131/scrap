import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
      <span className="font-mono text-xs tracking-wider text-brass-dark uppercase">Ticket not found</span>
      <h1 className="font-display font-bold text-5xl text-ink mt-3">404</h1>
      <p className="text-ink/55 mt-2 max-w-sm">
        This page got weighed, sorted, and recycled. Let's get you back to something useful.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded hover:bg-primary-light transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
