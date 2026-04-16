export default function ActivityItem({ title, statusLabel, statusTone, priorityLabel, priorityTone, dateLabel }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-[var(--ink)]">{title}</p>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className={`rounded-full border px-2 py-1 ${statusTone}`}>
            {statusLabel}
          </span>
          <span className={`rounded-full border px-2 py-1 ${priorityTone}`}>
            {priorityLabel}
          </span>
        </div>
      </div>
      <span className="text-xs font-semibold text-[var(--ink-soft)]">{dateLabel}</span>
    </div>
  )
}
