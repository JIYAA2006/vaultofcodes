function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900/60">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 text-2xl dark:bg-cyan-900/40">🔎</div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
        {onAction && actionLabel && (
          <button type="button" onClick={onAction} className="btn-primary">
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export default EmptyState;
