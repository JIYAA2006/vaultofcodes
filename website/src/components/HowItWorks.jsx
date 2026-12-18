import { ArrowDown, ArrowRight, BadgeCheck, BrainCircuit, Rocket, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Explore modern tech paths, skills, and the right learning roadmap for your goals.',
    icon: Search,
  },
  {
    number: '02',
    title: 'LEARN',
    description: 'Build foundations through focused learning, guided mentorship, and structured practice.',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'BUILD',
    description: 'Work on high-impact projects and real-world products with feedback to sharpen execution.',
    icon: BadgeCheck,
  },
  {
    number: '04',
    title: 'LAUNCH',
    description: 'Create career momentum with portfolio proof, product confidence, and market-ready skills.',
    icon: Rocket,
  },
];

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="career" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">How it works</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          Your path from learning to launch.
        </h2>
      </div>

      <div ref={ref} className="relative">
        <div className="hidden items-center justify-between px-2 md:flex">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-1 items-center justify-center">
                {index < steps.length - 1 ? (
                  <div className="absolute right-[-12%] top-1/2 h-px w-[55%] -translate-y-1/2 bg-gradient-to-r from-cyan-400/60 to-violet-400/60" />
                ) : null}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="w-full max-w-[220px] rounded-[28px] border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">{step.number}</div>
                  <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-5 md:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -25 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -25 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative pl-8"
              >
                <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-400 to-violet-500" />
                <div className="absolute left-[-0.9rem] top-5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 text-xs font-bold text-slate-950">
                  {step.number}
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center text-slate-400 md:hidden">
        <ArrowDown className="h-5 w-5" />
      </div>
    </section>
  );
}
