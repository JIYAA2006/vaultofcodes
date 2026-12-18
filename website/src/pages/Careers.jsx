import { useMemo, useState } from 'react';
import { ArrowDownUp, BriefcaseBusiness } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import OpportunityCard from '../components/OpportunityCard';
import OpportunityFilters from '../components/OpportunityFilters';
import { useOpportunities } from '../hooks/useOpportunities';
import { filterAndSortOpportunities } from '../utils/filters';

const TYPE_OPTIONS = ['All', 'Job', 'Internship'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'deadline', label: 'Deadline Soonest' },
  { value: 'title-asc', label: 'Title A-Z' },
  { value: 'title-desc', label: 'Title Z-A' },
];

function Careers() {
  const { opportunities, loading, error, refetch } = useOpportunities();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [filters, setFilters] = useState({
    type: 'All',
    department: 'All',
    workMode: 'All',
    location: 'All',
  });

  const departments = useMemo(
    () => Array.from(new Set(opportunities.map((opportunity) => opportunity.department).filter(Boolean))).sort(),
    [opportunities]
  );

  const locations = useMemo(
    () => Array.from(new Set(opportunities.map((opportunity) => opportunity.location).filter(Boolean))).sort(),
    [opportunities]
  );

  const workModes = useMemo(
    () => ['All', ...Array.from(new Set(opportunities.map((opportunity) => opportunity.workMode).filter(Boolean))).sort()],
    [opportunities]
  );

  const filterGroups = useMemo(
    () => [
      { name: 'type', label: 'Opportunity Type', items: TYPE_OPTIONS },
      { name: 'department', label: 'Department', items: ['All', ...departments] },
      { name: 'workMode', label: 'Work Mode', items: workModes },
      { name: 'location', label: 'Location', items: ['All', ...locations] },
    ],
    [departments, locations, workModes]
  );

  const visibleOpportunities = useMemo(
    () => filterAndSortOpportunities(opportunities, { ...filters, search, sort }),
    [opportunities, search, sort, filters]
  );

  const handleFilterChange = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const clearFilters = () => {
    setSearch('');
    setSort('newest');
    setFilters({ type: 'All', department: 'All', workMode: 'All', location: 'All' });
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
              <BriefcaseBusiness size={14} /> Build Your Career With Us
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Build Your Career With Us
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              Explore opportunities to learn, grow, and build real-world technology skills with a student-first, practice-driven environment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#opportunity-list" className="btn-primary">View Opportunities</a>
              <Link to="/about" className="btn-secondary">Learn About Us</Link>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-900 to-cyan-900 p-6 text-white shadow-xl shadow-cyan-900/20">
            <div className="rounded-[1.5rem] bg-white/5 p-5 backdrop-blur-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.2em] text-cyan-200">Opportunity pipeline</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-300">Live</span>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl bg-white/6 p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-cyan-200">Open roles</div>
                  <div className="mt-2 text-3xl font-black">{opportunities.length}</div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/6 p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-cyan-200">Jobs</div>
                    <div className="mt-2 text-2xl font-bold">{opportunities.filter((item) => item.type === 'Job').length}</div>
                  </div>
                  <div className="rounded-2xl bg-white/6 p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-cyan-200">Internships</div>
                    <div className="mt-2 text-2xl font-bold">{opportunities.filter((item) => item.type === 'Internship').length}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 space-y-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Search & filters</p>
            <h2 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">Explore opportunities</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900">
            <ArrowDownUp size={16} className="text-cyan-600" />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort opportunities"
              className="bg-transparent text-slate-700 outline-none dark:text-slate-200"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <OpportunityFilters
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onFilterChange={handleFilterChange}
          filterGroups={filterGroups}
          onClear={clearFilters}
        />
      </section>

      <section id="opportunity-list" className="mt-10">
        {opportunities.length === 0 ? (
          <EmptyState
            title="No opportunities are currently available."
            description="Please check back soon."
          />
        ) : visibleOpportunities.length === 0 ? (
          <EmptyState
            title="No opportunities match your search."
            description="Try another keyword or clear your filters to see more roles."
            actionLabel="Clear Filters"
            onAction={clearFilters}
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleOpportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Careers;
