import { useEffect, useMemo, useState } from 'react'
import { getTaskStats, getTasks } from '../services/task.service'
import ActivityItem from '../components/dashboard/ActivityItem'
import PriorityCard from '../components/dashboard/PriorityCard'
import StatsCard from '../components/dashboard/StatsCard'

const STATUS_LABELS = {
  pending: 'Pendientes',
  in_progress: 'En progreso',
  completed: 'Completadas',
}

const PRIORITY_LABELS = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
}

const STATUS_TONES = {
  pending: 'bg-slate-50 text-slate-600 border-slate-200',
  in_progress: 'bg-sky-50 text-sky-600 border-sky-200',
  completed: 'bg-emerald-50 text-emerald-600 border-emerald-200',
}

const PRIORITY_TONES = {
  low: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  high: 'bg-rose-50 text-rose-600 border-rose-200',
}

const formatDate = (value) => {
  if (!value) return 'Sin fecha limite'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Sin fecha limite'
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

const getTaskTimestamp = (task) => {
  const dateValue = task.updatedAt || task.createdAt || task.dueDate
  if (!dateValue) return 0
  const timestamp = new Date(dateValue).getTime()
  return Number.isNaN(timestamp) ? 0 : timestamp
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recentTasks, setRecentTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const totals = useMemo(() => {
    return {
      total: stats?.total ?? 0,
      pending: stats?.byStatus?.pending ?? 0,
      inProgress: stats?.byStatus?.in_progress ?? 0,
      completed: stats?.byStatus?.completed ?? 0,
      low: stats?.byPriority?.low ?? 0,
      medium: stats?.byPriority?.medium ?? 0,
      high: stats?.byPriority?.high ?? 0,
      overdue: stats?.overdue ?? 0,
      dueToday: stats?.dueToday ?? 0,
    }
  }, [stats])

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true)
      setError('')

      try {
        const [statsResponse, tasksResponse] = await Promise.all([
          getTaskStats(),
          getTasks(),
        ])

        setStats(statsResponse)

        const tasks = Array.isArray(tasksResponse)
          ? tasksResponse
          : tasksResponse?.tasks || []

        const sorted = [...tasks].sort(
          (a, b) => getTaskTimestamp(b) - getTaskTimestamp(a)
        )
        setRecentTasks(sorted.slice(0, 5))
      } catch (err) {
        setError(err?.message || 'No se pudo cargar el dashboard.')
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const isEmpty = !isLoading && !error && totals.total === 0

  return (
    <section className="mt-6 flex flex-col gap-6">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--ink-soft)]">
              Dashboard
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[var(--ink)]">
              Resumen de tu gestion de tareas
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Controla avances, prioridades y ultimas actualizaciones del equipo.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--ink-soft)]">
            {isLoading ? 'Cargando informacion...' : `${totals.total} tareas en total`}
          </div>
        </div>
      </header>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      ) : null}

      {isEmpty ? (
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 text-sm text-[var(--ink-soft)]">
          Aun no hay tareas registradas. Crea tu primera tarea para ver estadisticas.
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Total de tareas"
          value={totals.total}
          hint={totals.overdue ? `${totals.overdue} vencidas` : 'Todo al dia'}
          tone={totals.overdue ? 'default' : 'accent'}
        />
        <StatsCard
          label="Completadas"
          value={totals.completed}
          hint={totals.dueToday ? `${totals.dueToday} para hoy` : 'Buen ritmo'}
          tone="accent"
        />
        <StatsCard
          label="Pendientes"
          value={totals.pending}
          hint={totals.pending ? 'Prioriza hoy' : 'Sin pendientes'}
        />
        <StatsCard
          label="En progreso"
          value={totals.inProgress}
          hint={totals.inProgress ? 'En ejecucion' : 'Lista para planificar'}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[var(--ink)]">
                Ultimos movimientos
              </h3>
              <p className="text-sm text-[var(--ink-soft)]">
                Actividad reciente de tareas creadas o actualizadas.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-4 text-sm text-[var(--ink-soft)]">
              Cargando actividad...
            </div>
          ) : recentTasks.length === 0 ? (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-4 text-sm text-[var(--ink-soft)]">
              Aun no hay actividad reciente.
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">
              {recentTasks.map((task) => (
                <ActivityItem
                  key={task.id}
                  title={task.title}
                  statusLabel={STATUS_LABELS[task.status] || 'Pendiente'}
                  statusTone={STATUS_TONES[task.status] || STATUS_TONES.pending}
                  priorityLabel={PRIORITY_LABELS[task.priority] || 'Media'}
                  priorityTone={
                    PRIORITY_TONES[task.priority] || PRIORITY_TONES.medium
                  }
                  dateLabel={formatDate(task.updatedAt || task.createdAt)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="text-lg font-semibold text-[var(--ink)]">
            Prioridades activas
          </h3>
          <p className="text-sm text-[var(--ink-soft)]">
            Distribucion actual segun nivel de prioridad.
          </p>

          <div className="mt-4 flex flex-col gap-3">
            <PriorityCard
              label="Prioridad alta"
              value={totals.high}
              tone={PRIORITY_TONES.high}
            />
            <PriorityCard
              label="Prioridad media"
              value={totals.medium}
              tone={PRIORITY_TONES.medium}
            />
            <PriorityCard
              label="Prioridad baja"
              value={totals.low}
              tone={PRIORITY_TONES.low}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
