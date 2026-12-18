import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Cta() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[36px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/15 via-slate-900 to-violet-500/15 p-8 shadow-[0_30px_120px_rgba(14,165,233,0.22)] sm:p-12">
        <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-12 bottom-8 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">Ready to build your future?</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Learn practical skills. Build real projects. Launch your career.
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <MagneticButton href="#programs" className="w-full justify-center px-6 py-3.5 text-base">
              Explore Programs
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#software" variant="secondary" className="w-full justify-center px-6 py-3.5 text-base">
              Explore Software
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
