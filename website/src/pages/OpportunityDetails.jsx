import { ArrowLeft, CalendarDays, CheckCircle2, MapPin, Sparkles, TimerReset } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import BookmarkButton from '../components/BookmarkButton';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import ShareButton from '../components/ShareButton';
import { useOpportunities } from '../hooks/useOpportunities';
import { formatDate } from '../utils/formatDate';

function OpportunityDetails() {
  const { id } = useParams();
  const { opportunities, loading, error, refetch } = useOpportunities();

  const opportunity = opportunities.find((item) => String(item.id) === String(id)) || null;

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <LoadingState message="Loading opportunity details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Opportunity not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">The role you are looking for may no longer be available.</p>
          <Link to="/careers" className="btn-primary mt-6 inline-flex">
            Back to Careers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/careers" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 dark:text-cyan-300">
          <ArrowLeft size={16} /> Back to Careers
        </Link>
        <div className="flex items-center gap-3">
          <BookmarkButton opportunityId={opportunity.id} />
          <ShareButton opportunityTitle={opportunity.title} opportunityId={opportunity.id} />
        </div>
      </div>

      <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-8 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-cyan-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">{opportunity.type}</span>
            <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">{opportunity.workMode}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">{opportunity.status}</span>
          </div>
          <h1 className="mt-5 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">{opportunity.title}</h1>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Department</div>
              <div className="mt-2 font-semibold text-slate-900 dark:text-white">{opportunity.department}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Location</div>
              <div className="mt-2 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><MapPin size={16} className="text-cyan-500" /> {opportunity.location}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Experience</div>
              <div className="mt-2 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><Sparkles size={16} className="text-cyan-500" /> {opportunity.experience}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/80">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Duration</div>
              <div className="mt-2 flex items-center gap-2 font-semibold text-slate-900 dark:text-white"><TimerReset size={16} className="text-cyan-500" /> {opportunity.duration}</div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">Role overview</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{opportunity.description}</p>

            <div className="mt-8">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Skills</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {opportunity.skills.length ? (
                  opportunity.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-500 dark:text-slate-400">Skills not specified.</span>
                )}
              </div>
            </div>
          </div>

          <aside className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/80">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Application details</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-3">
                <CalendarDays size={16} className="text-cyan-500" />
                <span>Deadline: {opportunity.deadline ? formatDate(opportunity.deadline) : 'Open until filled'}</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-emerald-500" />
                <span>Status: {opportunity.status}</span>
              </li>
            </ul>

            {opportunity.applyLink ? (
              <a href={opportunity.applyLink} target="_blank" rel="noreferrer" className="btn-primary mt-6 w-full justify-center">
                Apply Now
              </a>
            ) : (
              <button type="button" disabled className="btn-primary mt-6 w-full justify-center disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50">
                Application link unavailable
              </button>
            )}
          </aside>
        </div>
      </article>
    </div>
  );
}

export default OpportunityDetails;
