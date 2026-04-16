import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Register() {
  const navigate = useNavigate()
  const { isAuthenticated, signUp } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('Creando tu cuenta...')
    setIsSubmitting(true)

    try {
      await signUp({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      setMessage('Cuenta creada. Redirigiendo...')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err?.message || 'No se pudo crear la cuenta.')
      setMessage('')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="flex h-full flex-col justify-center">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-soft)]">
          Crea tu cuenta
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-[var(--ink)]">
          Empieza en minutos
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Organiza tu flujo de trabajo y mantente al dia con tus tareas.
        </p>
      </div>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="text-sm text-[var(--ink-soft)]">
          Nombre completo
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Andrea Gutierrez"
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            required
          />
        </label>

        <label className="text-sm text-[var(--ink-soft)]">
          Correo electronico
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            autoComplete="email"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            required
          />
        </label>

        <label className="text-sm text-[var(--ink-soft)]">
          Contrasena
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimo 8 caracteres"
            autoComplete="new-password"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            minLength={8}
            required
          />
        </label>

        {error ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
            {error}
          </p>
        ) : null}

        {!error && message ? (
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)] transition-opacity disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
      </form>

      <p className="mt-6 text-sm text-[var(--ink-soft)]">
        Ya tienes cuenta?{' '}
        <Link className="font-semibold text-[var(--accent)]" to="/login">
          Iniciar sesion
        </Link>
      </p>
    </div>
  )
}
