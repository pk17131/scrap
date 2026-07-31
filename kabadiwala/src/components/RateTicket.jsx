export default function RateTicket({ category, className = '' }) {
  return (
    <div className={`ticket overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-5 pt-4">
        <span className="font-mono text-[11px] tracking-wider text-muted">
          TICKET #{category.ticketNo}
        </span>
        <span className="font-mono text-[11px] tracking-wider text-brass-dark bg-brass/15 px-2 py-0.5 rounded-full">
          TODAY'S RATE
        </span>
      </div>

      <h3 className="font-display font-bold text-xl text-primary px-5 mt-2">
        {category.name}
      </h3>

      <div className="px-5 py-1 flex items-center gap-2 text-xs text-muted">
        <span className="font-mono">per {category.unit}</span>
      </div>

      <div className="mt-2 border-t border-dashed border-ink/15 relative">
        <span className="absolute -left-[9px] -top-[9px] w-[18px] h-[18px] bg-paper rounded-full" />
        <span className="absolute -right-[9px] -top-[9px] w-[18px] h-[18px] bg-paper rounded-full" />
      </div>

      <ul className="px-5 py-3 space-y-2.5">
        {category.items.map((item) => (
          <li key={item.label} className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-ink/80">{item.label}</span>
            <span className="flex-1 border-b border-dotted border-ink/20 translate-y-[-3px]" />
            <span className="font-mono text-sm font-medium text-primary whitespace-nowrap">
              ₹{item.rate.toLocaleString('en-IN')}
            </span>
          </li>
        ))}
      </ul>

      <div className="px-5 pb-4 pt-1">
        <span className="text-[11px] font-mono text-muted">
          *Rates vary slightly by city and material condition
        </span>
      </div>
    </div>
  )
}
