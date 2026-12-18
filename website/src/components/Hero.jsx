import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

const stats = [
  { label: '1200+ learners', tone: 'cyan' },
  { label: '200+ mentor sessions', tone: 'violet' },
  { label: '94% job readiness', tone: 'emerald' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-8 sm:pt-10">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_28%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-20 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col justify-center"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Technology education meets software innovation
          </div>

          <h1 className="max-w-2xl text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl">
            Learn. Build. Launch.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            VaultofCodes helps learners turn curiosity into real-world tech skills through structured programs, projects, internships, and modern SaaS-driven thinking.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#programs" className="px-6 py-3.5 text-base">
              Explore Programs
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#software" variant="secondary" className="px-6 py-3.5 text-base">
              <Play className="h-4 w-4" />
              Explore Software
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            {stats.map((item) => (
              <div key={item.label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 backdrop-blur-sm">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    item.tone === 'cyan'
                      ? 'bg-cyan-400'
                      : item.tone === 'violet'
                        ? 'bg-violet-400'
                        : 'bg-emerald-400'
                  }`}
                />
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
          className="relative flex items-center justify-center"
        >
          <div className="absolute inset-5 rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-slate-900/95 to-violet-500/10 blur-2xl" />

          <div className="relative w-full max-w-xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/75 p-5 shadow-[0_30px_100px_rgba(15,23,42,0.85)] backdrop-blur-xl sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Product Lab
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-cyan-300">Featured path</div>
                <div className="mt-3 text-2xl font-bold text-white">Full Stack Developer</div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                  <span>Project-driven learning</span>
                  <span className="font-medium text-emerald-300">92% complete</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] border border-cyan-400/20 bg-cyan-500/10 p-4">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-cyan-200">Workshops</div>
                  <div className="mt-2 text-3xl font-black text-white">100+</div>
                </div>
                <div className="rounded-[22px] border border-violet-400/20 bg-violet-500/10 p-4">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-violet-200">Projects</div>
                  <div className="mt-2 text-3xl font-black text-white">500+</div>
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Mentor feedback</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-emerald-300">Live</span>
                </div>
                <div className="mt-4 h-2.5 rounded-full bg-slate-700">
                  <div className="h-2.5 w-[78%] rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {['React', 'Python', 'AI'].map((skill) => (
                  <div key={skill} className="rounded-[18px] border border-white/10 bg-slate-900/80 px-3 py-2 text-center text-sm font-medium text-slate-200">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
