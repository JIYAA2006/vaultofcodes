function FilterPanel({ selected, onChange, options }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {options.map((group) => (
        <label key={group.name} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          <span className="mb-2 block">{group.label}</span>
          <select
            value={selected[group.name]}
            onChange={(event) => onChange(group.name, event.target.value)}
            aria-label={group.label}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-cyan-900"
          >
            {group.items.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

export default FilterPanel;
