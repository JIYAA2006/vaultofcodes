import { ArrowUpRight, Rocket, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const offerings = [
  {
    id: 'edtech',
    title: 'EDTECH',
    icon: ShieldCheck,
    description:
      'Practical technology education that turns concepts into skills through structured learning paths, live mentorship, and project-driven instruction.',
    bullet: 'Programs • Workshops • Internships • Mentorship',
  },
  {
    id: 'software',
    title: 'SOFTWARE & SaaS',
    icon: Rocket,
    description:
      'Build and ship technology products that solve real problems, from internal tooling and workflows to scalable SaaS experiences.',
    bullet: 'Products • Platforms • Experiments • Launch support',
  },
];

export default function WhatWeDo() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">What we do</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          A modern learning company built for technology careers.
        </h2>
      </div>

      <div ref={ref} className="grid gap-6 lg:grid-cols-2">
        {offerings.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10 opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 p-3 text-cyan-200">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-3xl font-black tracking-tight text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-300">{item.description}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-slate-200">{item.bullet}</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/50 text-slate-200 transition group-hover:translate-x-1 group-hover:text-cyan-200">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
