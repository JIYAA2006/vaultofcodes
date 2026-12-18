import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';

function OpportunityFilters({ search, onSearchChange, filters, onFilterChange, filterGroups, onClear }) {
  return (
    <div className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0 flex-1">
          <SearchBar value={search} onChange={onSearchChange} />
        </div>
        <button type="button" onClick={onClear} className="btn-secondary w-full xl:w-auto">
          Clear Filters
        </button>
      </div>

      <FilterPanel selected={filters} onChange={onFilterChange} options={filterGroups} />
    </div>
  );
}

export default OpportunityFilters;
