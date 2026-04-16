import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const { isAuthenticated, signIn } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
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
    setMessage('Verificando credenciales...')
    setIsSubmitting(true)

    try {
      await signIn({
        email: form.email.trim(),
        password: form.password,
      })
      setMessage('Sesion iniciada. Redirigiendo...')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err?.message || 'No se pudo iniciar sesion.')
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
          Bienvenido de nuevo
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-[var(--ink)]">
          Inicia sesion
        </h2>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Usa tus credenciales para continuar con tu panel.
        </p>
      </div>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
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
            placeholder="••••••••"
            autoComplete="current-password"
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            required
          />
        </label>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[var(--ink-soft)]">
            <input type="checkbox" className="h-4 w-4" />
            Recordarme
          </label>
          <button className="text-[var(--accent)]" type="button">
            Olvide mi contrasena
          </button>
        </div>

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
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-6 text-sm text-[var(--ink-soft)]">
        No tienes cuenta?{' '}
        <Link className="font-semibold text-[var(--accent)]" to="/register">
          Crear cuenta
        </Link>
      </p>
    </div>
  )
}
