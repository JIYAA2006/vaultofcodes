import { Search } from 'lucide-react';

function SearchBar({ value, onChange, label = 'Search opportunities' }) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">{label}</span>
      <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, skill, or department"
        aria-label={label}
        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-cyan-900"
      />
    </label>
  );
}

export default SearchBar;
