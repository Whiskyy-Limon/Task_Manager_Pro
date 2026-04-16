import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', count: 3, to: '/dashboard' },
  { label: 'Tasks', count: 12, to: '/tasks' },
  { label: 'Calendar' },
  { label: 'Team' },
  { label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="flex w-full flex-col gap-6 border-b border-[var(--border)] bg-[var(--surface)] px-6 py-6 md:w-64 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-soft)]">
            Workspace
          </p>
          <h1 className="text-lg font-semibold text-[var(--ink)]">Task Manager Pro</h1>
        </div>
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
          Pro
        </span>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to ?? '#'}
            aria-disabled={!item.to}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                item.to
                  ? isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-soft)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                  : 'cursor-not-allowed text-[var(--ink-soft)] opacity-60'
              }`
            }
            tabIndex={item.to ? 0 : -1}
            onClick={(event) => {
              if (!item.to) {
                event.preventDefault()
              }
            }}
          >
            <span>{item.label}</span>
            {item.count ? (
              <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-xs text-[var(--ink)]">
                {item.count}
              </span>
            ) : null}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-sm text-[var(--ink-soft)]">
        <p className="font-semibold text-[var(--ink)]">Tip del dia</p>
        <p className="mt-2">Crea bloques de enfoque para priorizar tareas criticas.</p>
      </div>
    </aside>
  )
}
