export default function PriorityCard({ label, value, tone }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3">
      <span className="text-sm font-medium text-[var(--ink)]">{label}</span>
      <span className={`rounded-full border px-2 py-1 text-xs ${tone}`}>{value}</span>
    </div>
  )
}
