function LoadingState({ message = 'Loading opportunities...' }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-[1.75rem] border border-slate-200 bg-white py-12 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="space-y-4">
        <div className="mx-auto flex h-14 w-14 animate-spin items-center justify-center rounded-full border-4 border-cyan-100 border-t-cyan-500 dark:border-slate-700 dark:border-t-cyan-400" />
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{message}</p>
      </div>
    </div>
  );
}

export default LoadingState;
