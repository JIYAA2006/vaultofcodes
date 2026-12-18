import { ArrowRight, BookOpen, BriefcaseBusiness, Globe, Layers3, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const reasons = [
  {
    title: 'Practical Learning',
    description: 'Hands-on work, live projects, and guided execution instead of passive theory.',
    icon: BookOpen,
  },
  {
    title: 'Industry-Focused Skills',
    description: 'Career-aligned programs designed around modern tooling, workflows, and market needs.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Real Projects',
    description: 'Students build artifacts they can showcase in portfolios, interviews, and recruiter conversations.',
    icon: Layers3,
  },
  {
    title: 'Technology-First Approach',
    description: 'Modern stacks, relevant automation, and future-ready learning paths built for real impact.',
    icon: Sparkles,
  },
  {
    title: 'Accessible Learning',
    description: 'Flexible support, structured guidance, and practical resources that make learning approachable.',
    icon: Globe,
  },
  {
    title: 'Software Innovation',
    description: 'We train builders who can both learn technology and build software products around it.',
    icon: ShieldCheck,
  },
];

export default function WhyVaultofCodes() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">Why VaultofCodes</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          Learn technology the way modern teams build it.
        </h2>
      </div>

      <div ref={ref} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <motion.article
              key={reason.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="inline-flex rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 p-3 text-cyan-200">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{reason.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{reason.description}</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-cyan-200">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
