import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Topbar() {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const handleLogout = () => {
    signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-[var(--ink-soft)]">Hola, Andrea</p>
        <h2 className="text-2xl font-semibold text-[var(--ink)]">
          Bienvenida a tu panel
        </h2>
      </div>

      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        <div className="flex w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--ink-soft)] md:w-64">
          <span className="text-base">🔍</span>
          <input
            className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
            placeholder="Buscar tareas"
            type="text"
          />
        </div>
        <button
          className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
          type="button"
          onClick={handleLogout}
        >
          Cerrar sesion
        </button>
        <button
          className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow)]"
          type="button"
        >
          + Nueva tarea
        </button>
      </div>
    </div>
  )
}
