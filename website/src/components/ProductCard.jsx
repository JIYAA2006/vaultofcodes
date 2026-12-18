import { ArrowRight, BriefcaseBusiness, FlaskConical, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  ShieldCheck,
  BriefcaseBusiness,
  Users,
  FlaskConical,
};

export default function ProductCard({ product, featured = false }) {
  const Icon = iconMap[product.icon] || ShieldCheck;

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className={`group relative overflow-hidden rounded-[30px] border border-white/10 bg-slate-950/50 p-6 backdrop-blur-sm ${featured ? 'lg:col-span-2' : ''}`}
    >
      <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-r ${product.accent} opacity-70 blur-3xl`} />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent}`}>
            <Icon className="h-7 w-7 text-white" />
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-cyan-200">
            {product.category}
          </span>
        </div>

        <div className="mt-8 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white">{product.name}</h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">{product.description}</p>
          </div>
          <div className="hidden rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition group-hover:border-cyan-300/50 group-hover:text-cyan-200 md:block">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400">Key benefit</div>
          <p className="mt-2 text-base font-medium text-white">{product.benefit}</p>
        </div>
      </div>
    </motion.article>
  );
}
