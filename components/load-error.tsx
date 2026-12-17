export function LoadError() {
  return (
    <div role="alert" className="py-20 text-center">
      <p className="text-sm text-on-surface">No pudimos cargar tu información.</p>
      <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary">
        Reintentar
      </button>
    </div>
  )
}
