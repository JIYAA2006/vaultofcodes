import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function ProgramCard({ program }) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.5)] backdrop-blur-sm"
    >
      <div className={`absolute inset-x-4 top-0 h-28 rounded-full bg-gradient-to-r ${program.accent} opacity-60 blur-3xl`} />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200">
            {program.category}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-300">{program.level}</span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${program.accent}`}>
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">
            {program.duration}
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-bold text-white">{program.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{program.description}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Duration</div>
            <div className="mt-1 font-semibold text-white">{program.duration}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Learners</div>
            <div className="mt-1 font-semibold text-white">{program.learners}</div>
          </div>
        </div>

        <MagneticButton href="#contact" className="mt-6 w-full" variant="secondary">
          Explore Program
          <ArrowRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </motion.article>
  );
}
