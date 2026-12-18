import { ArrowRight } from 'lucide-react';
import { programs } from '../data/programs';
import ProgramCard from './ProgramCard';
import SectionHeading from './SectionHeading';

export default function Programs() {
  return (
    <section id="programs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Featured programs"
          title="Learn the skills that power modern careers."
          description="Structured learning tracks built for web, AI, security, and software engineering with portfolio outcomes."
        />
        <a
          href="#contact"
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
        >
          View All Programs
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {programs.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </div>
    </section>
  );
}
