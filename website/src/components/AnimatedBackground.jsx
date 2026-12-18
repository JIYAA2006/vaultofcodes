import { motion } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

export default function AnimatedBackground() {
  const { x, y } = useMousePosition();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.12),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.1),_transparent_30%),#020817]" />

      <motion.div
        className="absolute left-[-10rem] top-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"
        animate={{ x: x * 60, y: y * 60 }}
        transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }}
      />
      <motion.div
        className="absolute right-[-8rem] top-1/3 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"
        animate={{ x: x * -70, y: y * -70 }}
        transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.6 }}
      />
      <motion.div
        className="absolute bottom-[-7rem] left-1/3 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
        animate={{ x: x * 45, y: y * 45 }}
        transition={{ type: 'spring', stiffness: 60, damping: 22, mass: 0.7 }}
      />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 90%)',
        }}
      />
    </div>
  );
}
