import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className="h-full rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 text-sm font-bold text-white">
          {testimonial.name
            .split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')}
        </div>
        <div>
          <div className="font-semibold text-white">{testimonial.name}</div>
          <div className="text-sm text-slate-400">{testimonial.role}</div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1 text-amber-300">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={`${testimonial.id}-${index}`} className="h-4 w-4 fill-current" />
        ))}
      </div>

      <p className="mt-5 text-base leading-7 text-slate-200">“{testimonial.quote}”</p>
    </motion.article>
  );
}
