import { useEffect, useMemo, useState } from 'react'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from '../services/task.service'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import Modal from '../components/ui/Modal'
import SkeletonCard from '../components/ui/SkeletonCard'
import ToastStack from '../components/ui/ToastStack'

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'completed', label: 'Completado' },
]

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Baja' },
  { value: 'medium', label: 'Media' },
  { value: 'high', label: 'Alta' },
]

const initialFormState = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: '',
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

const getBadgeStyles = (kind) => {
  switch (kind) {
    case 'high':
      return 'bg-rose-50 text-rose-600 border-rose-200'
    case 'medium':
      return 'bg-amber-50 text-amber-600 border-amber-200'
    case 'low':
      return 'bg-emerald-50 text-emerald-600 border-emerald-200'
    case 'completed':
      return 'bg-emerald-50 text-emerald-600 border-emerald-200'
    case 'in_progress':
      return 'bg-sky-50 text-sky-600 border-sky-200'
    case 'pending':
    default:
      return 'bg-slate-50 text-slate-600 border-slate-200'
  }
}

const isAllowedOption = (value, options) =>
  options.some((option) => option.value === value)

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [filters, setFilters] = useState({ status: 'all', priority: 'all', q: '' })
  const [form, setForm] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [confirmTask, setConfirmTask] = useState(null)
  const [toasts, setToasts] = useState([])

  const queryParams = useMemo(() => {
    const params = {}
    if (filters.status !== 'all') params.status = filters.status
    if (filters.priority !== 'all') params.priority = filters.priority
    if (filters.q.trim()) params.q = filters.q.trim()
    return params
  }, [filters])

  const pushToast = (type, message) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((prev) => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3000)
  }

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const loadTasks = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await getTasks(queryParams)
      setTasks(Array.isArray(data) ? data : data?.tasks || [])
    } catch (err) {
      const message = err?.message || 'No se pudieron cargar las tareas.'
      setError(message)
      pushToast('error', message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [queryParams])

  const handleFilterChange = (event) => {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(initialFormState)
    setErrors({})
    setIsFormOpen(true)
  }

  const openEdit = (task) => {
    setEditingId(task.id)
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending',
      priority: task.priority || 'medium',
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
    })
    setErrors({})
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setErrors({})
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!form.title.trim()) {
      nextErrors.title = 'El titulo es obligatorio.'
    }
    if (!isAllowedOption(form.status, STATUS_OPTIONS)) {
      nextErrors.status = 'Selecciona un estado valido.'
    }
    if (!isAllowedOption(form.priority, PRIORITY_OPTIONS)) {
      nextErrors.priority = 'Selecciona una prioridad valida.'
    }
    if (form.dueDate) {
      const dateValue = new Date(form.dueDate)
      if (Number.isNaN(dateValue.getTime())) {
        nextErrors.dueDate = 'Ingresa una fecha valida.'
      } else {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        if (dateValue < today) {
          nextErrors.dueDate = 'La fecha debe ser hoy o futura.'
        }
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!validateForm()) return

    setIsSaving(true)

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate ? form.dueDate : null,
    }

    try {
      if (editingId) {
        await updateTask(editingId, payload)
        pushToast('success', 'Tarea actualizada correctamente.')
      } else {
        await createTask(payload)
        pushToast('success', 'Tarea creada correctamente.')
      }
      setForm(initialFormState)
      setEditingId(null)
      setIsFormOpen(false)
      await loadTasks()
    } catch (err) {
      const message = err?.message || 'No se pudo guardar la tarea.'
      setError(message)
      pushToast('error', message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteRequest = (task) => {
    setConfirmTask(task)
  }

  const handleDeleteConfirm = async () => {
    if (!confirmTask?.id) return
    setIsDeleting(true)
    try {
      await deleteTask(confirmTask.id)
      pushToast('success', 'Tarea eliminada correctamente.')
      setConfirmTask(null)
      await loadTasks()
    } catch (err) {
      const message = err?.message || 'No se pudo eliminar la tarea.'
      setError(message)
      pushToast('error', message)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleStatusChange = async (taskId, status) => {
    setError('')
    try {
      await updateTask(taskId, { status })
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, status } : task))
      )
      pushToast('success', 'Estado actualizado.')
    } catch (err) {
      const message = err?.message || 'No se pudo actualizar el estado.'
      setError(message)
      pushToast('error', message)
    }
  }

  const isEmpty = !isLoading && tasks.length === 0 && !error

  const fieldClass = (name) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none ${
      errors[name]
        ? 'border-rose-300 focus:border-rose-400'
        : 'border-[var(--border)] focus:border-[var(--accent)]'
    }`

  return (
    <section className="mt-6 grid gap-6">
      <ToastStack toasts={toasts} onDismiss={dismissToast} />

      <div className="space-y-5">
        <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[var(--ink)]">Tareas</h2>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">
                Administra prioridades, fechas limite y estados en tiempo real.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--ink-soft)]">
                <span className="text-base">🔍</span>
                <input
                  className="w-40 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
                  name="q"
                  placeholder="Buscar por texto"
                  type="text"
                  value={filters.q}
                  onChange={handleFilterChange}
                />
              </div>
              <select
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--ink)]"
              >
                <option value="all">Estado</option>
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <select
                name="priority"
                value={filters.priority}
                onChange={handleFilterChange}
                className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--ink)]"
              >
                <option value="all">Prioridad</option>
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setFilters({ status: 'all', priority: 'all', q: '' })}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--ink)]"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={openCreate}
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow)]"
              >
                + Nueva tarea
              </button>
            </div>
          </div>
        </header>

        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <div className="grid gap-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <SkeletonCard key={`skeleton-${index}`} />
            ))}
          </div>
        ) : isEmpty ? (
          <EmptyState
            title="Aun no tienes tareas"
            description="Crea la primera tarea para empezar a organizar tu trabajo."
            actionLabel="Crear tarea"
            onAction={openCreate}
          />
        ) : (
          <div className="grid gap-4">
            {tasks.map((task) => (
              <article
                key={task.id}
                className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {task.title}
                    </h3>
                    {task.description ? (
                      <p className="mt-2 text-sm text-[var(--ink-soft)]">
                        {task.description}
                      </p>
                    ) : null}
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <span
                        className={`rounded-full border px-2 py-1 ${getBadgeStyles(
                          task.status
                        )}`}
                      >
                        {
                          STATUS_OPTIONS.find((option) => option.value === task.status)
                            ?.label
                        }
                      </span>
                      <span
                        className={`rounded-full border px-2 py-1 ${getBadgeStyles(
                          task.priority
                        )}`}
                      >
                        {
                          PRIORITY_OPTIONS.find(
                            (option) => option.value === task.priority
                          )?.label
                        }
                      </span>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-1 text-[var(--ink-soft)]">
                        {formatDate(task.dueDate)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--ink)]"
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(task.id, event.target.value)
                      }
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => openEdit(task)}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs text-[var(--ink)]"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteRequest(task)}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingId ? 'Editar tarea' : 'Nueva tarea'}
        subtitle="Completa los datos para mantener el equipo alineado."
        footer={
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeForm}
              disabled={isSaving}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="task-form"
              disabled={isSaving}
              className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving
                ? 'Guardando...'
                : editingId
                  ? 'Actualizar tarea'
                  : 'Crear tarea'}
            </button>
          </div>
        }
      >
        <form id="task-form" className="grid gap-4" onSubmit={handleSubmit}>
          <label className="text-sm text-[var(--ink-soft)]">
            Titulo
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleFormChange}
              placeholder="Ej: Revisar reporte semanal"
              className={fieldClass('title')}
            />
            {errors.title ? (
              <span className="mt-2 block text-xs text-rose-600">
                {errors.title}
              </span>
            ) : null}
          </label>

          <label className="text-sm text-[var(--ink-soft)]">
            Descripcion
            <textarea
              name="description"
              value={form.description}
              onChange={handleFormChange}
              placeholder="Contexto breve para el equipo"
              rows={3}
              className={fieldClass('description')}
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-[var(--ink-soft)]">
              Estado
              <select
                name="status"
                value={form.status}
                onChange={handleFormChange}
                className={`mt-2 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[var(--ink)] ${
                  errors.status
                    ? 'border-rose-300 focus:border-rose-400'
                    : 'border-[var(--border)] focus:border-[var(--accent)]'
                }`}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.status ? (
                <span className="mt-2 block text-xs text-rose-600">
                  {errors.status}
                </span>
              ) : null}
            </label>

            <label className="text-sm text-[var(--ink-soft)]">
              Prioridad
              <select
                name="priority"
                value={form.priority}
                onChange={handleFormChange}
                className={`mt-2 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[var(--ink)] ${
                  errors.priority
                    ? 'border-rose-300 focus:border-rose-400'
                    : 'border-[var(--border)] focus:border-[var(--accent)]'
                }`}
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.priority ? (
                <span className="mt-2 block text-xs text-rose-600">
                  {errors.priority}
                </span>
              ) : null}
            </label>
          </div>

          <label className="text-sm text-[var(--ink-soft)]">
            Fecha limite
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleFormChange}
              className={fieldClass('dueDate')}
            />
            {errors.dueDate ? (
              <span className="mt-2 block text-xs text-rose-600">
                {errors.dueDate}
              </span>
            ) : null}
          </label>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmTask)}
        title="Eliminar tarea"
        description={
          confirmTask
            ? `Estas seguro de eliminar "${confirmTask.title}"? Esta accion no se puede deshacer.`
            : ''
        }
        confirmLabel="Eliminar"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmTask(null)}
        isBusy={isDeleting}
      />
    </section>
  )
}
