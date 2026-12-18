import { ArrowRight, TrendingUp } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import TestimonialCard from './TestimonialCard';

export default function Community() {
  return (
    <section id="tests" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">Student community</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            People grow faster when they learn together.
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200">
          <TrendingUp className="h-4 w-4 text-cyan-300" />
          4.9/5 learner satisfaction
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>

      <div className="mt-10 grid gap-4 rounded-[30px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-slate-900/60 to-violet-500/10 p-6 sm:grid-cols-3">
        <div>
          <div className="text-3xl font-black text-white">8.4K</div>
          <div className="mt-2 text-sm text-slate-300">Community members</div>
        </div>
        <div>
          <div className="text-3xl font-black text-white">62%</div>
          <div className="mt-2 text-sm text-slate-300">Career transitions in 6 months</div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-3xl font-black text-white">200+</div>
            <div className="mt-2 text-sm text-slate-300">Mentor sessions</div>
          </div>
          <a href="#contact" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/50 hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
