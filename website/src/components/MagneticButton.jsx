import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticButton({ children, href, className = '', variant = 'primary', ...props }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.3 });

  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.18);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass =
    variant === 'secondary'
      ? 'border border-white/15 bg-white/5 text-white hover:border-cyan-300/50 hover:bg-white/10'
      : 'bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)]';

  return (
    <motion.a
      href={href}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 ${baseClass} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
