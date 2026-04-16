import { useEffect } from 'react'

export default function Modal({
  isOpen,
  title,
  subtitle,
  children,
  footer,
  onClose,
  closeOnBackdrop = true,
}) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4 py-6">
      <div
        className="absolute inset-0"
        onClick={closeOnBackdrop ? onClose : undefined}
      />
      <div
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-[var(--border)] bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {title ? (
              <h3 className="text-xl font-semibold text-[var(--ink)]">
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p className="mt-2 text-sm text-[var(--ink-soft)]">{subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--ink)]"
          >
            Cerrar
          </button>
        </div>

        <div className="mt-6">{children}</div>

        {footer ? <div className="mt-6">{footer}</div> : null}
      </div>
    </div>
  )
}
