import { ArrowRight, Briefcase, CalendarDays, MapPin, Sparkles, TimerReset } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookmarkButton from './BookmarkButton';
import { formatDate } from '../utils/formatDate';

function OpportunityCard({ opportunity }) {
  const deadlineLabel = opportunity.deadline ? formatDate(opportunity.deadline) : 'Open until filled';

  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex rounded-full bg-cyan-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
              {opportunity.type}
            </span>
            <span className="inline-flex rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
              {opportunity.workMode}
            </span>
          </div>
          <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{opportunity.title}</h3>
        </div>
        <BookmarkButton opportunityId={opportunity.id} />
      </div>

      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Briefcase size={16} className="text-cyan-500" />
          <span>{opportunity.department}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-cyan-500" />
          <span>{opportunity.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-cyan-500" />
          <span>{opportunity.experience}</span>
        </div>
        <div className="flex items-center gap-2">
          <TimerReset size={16} className="text-cyan-500" />
          <span>{opportunity.duration}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {opportunity.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {skill}
          </span>
        ))}
      </div>

      <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{opportunity.description}</p>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-cyan-500" />
          <span>{deadlineLabel}</span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        {opportunity.applyLink ? (
          <a href={opportunity.applyLink} target="_blank" rel="noreferrer" className="btn-primary flex-1 justify-center">
            Apply Now
          </a>
        ) : (
          <button type="button" disabled className="btn-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 flex-1 justify-center">
            Application link unavailable
          </button>
        )}

        <Link to={`/careers/${opportunity.id}`} className="btn-secondary flex-1 justify-center">
          View Details
        </Link>
      </div>
    </article>
  );
}

export default OpportunityCard;
