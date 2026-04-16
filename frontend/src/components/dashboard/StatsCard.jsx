export default function StatsCard({ label, value, hint, tone = 'default' }) {
  const toneClasses = {
    default: 'bg-[var(--surface)] text-[var(--ink)]',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent)]',
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <p className="text-sm text-[var(--ink-soft)]">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <h3 className="text-3xl font-semibold text-[var(--ink)]">{value}</h3>
        {hint ? (
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              toneClasses[tone] || toneClasses.default
            }`}
          >
            {hint}
          </span>
        ) : null}
      </div>
    </div>
  )
}
