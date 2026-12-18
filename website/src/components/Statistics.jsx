import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: 50, suffix: 'K+', label: 'Students' },
  { value: 100, suffix: '+', label: 'Programs' },
  { value: 10, suffix: 'K+', label: 'Projects' },
  { value: 50, suffix: '+', label: 'Workshops' },
];

function Counter({ value, suffix, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-black tracking-tight text-white sm:text-5xl"
      >
        {isInView ? (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {value}
            {suffix}
          </motion.span>
        ) : (
          <span>0{suffix}</span>
        )}
      </motion.div>
      <div className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-300">{label}</div>
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-slate-950/60 p-8 shadow-[0_40px_120px_rgba(2,6,23,0.7)] sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">By the numbers</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Real momentum built through skill, projects, and community.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Counter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
