const TONE_MAP = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  error: 'border-rose-200 bg-rose-50 text-rose-700',
  info: 'border-slate-200 bg-slate-50 text-slate-700',
}

export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed right-6 top-6 z-50 flex w-full max-w-xs flex-col gap-3"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto rounded-2xl border px-4 py-3 text-sm shadow-lg ${
            TONE_MAP[toast.type] || TONE_MAP.info
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <span>{toast.message}</span>
            <button
              type="button"
              className="text-xs font-semibold"
              onClick={() => onDismiss(toast.id)}
            >
              Cerrar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
