export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-6 py-10 text-[var(--ink)]">
      <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--shadow)]">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--ink-soft)]">
            Task Manager Pro
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-[var(--ink)]">
            Organiza tu trabajo con claridad
          </h1>
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            Centraliza tareas, prioridades y fechas limite. Mantente al dia con
            un panel que te ayuda a tomar decisiones rapidas.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              'Seguimiento de tareas en tiempo real',
              'Alertas de prioridades y fechas limite',
              'Equipo alineado con objetivos claros',
              'Paneles con metricas listas para el reporte',
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-sm text-[var(--ink-soft)]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-[var(--shadow)]">
          {children}
        </section>
      </div>
    </div>
  )
}
