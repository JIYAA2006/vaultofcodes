function ErrorState({ message = "We're unable to load current opportunities.", onRetry }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-[1.75rem] border border-rose-200 bg-rose-50 p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-rose-950/30">
      <div className="max-w-md space-y-4">
        <div className="text-4xl">⚠️</div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">We’re unable to load current opportunities.</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{message}</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="btn-primary">
            Retry
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorState;
