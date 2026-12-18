import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Software', href: '#software' },
  { label: 'About', href: '#about' },
  { label: 'Career', href: '#career' },
  { label: 'Free Tests', href: '#tests' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash || '#home';
      setActiveSection(currentHash.replace('#', ''));
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="VaultofCodes home page">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500 text-lg font-black text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.45)]">
            V
          </div>
          <div>
            <div className="text-lg font-black tracking-tight text-white">VaultofCodes</div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Learn. Build. Grow.</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative text-sm font-medium transition ${
                activeSection === item.href.replace('#', '')
                  ? 'text-cyan-300'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.href.replace('#', '') ? (
                <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#contact" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Login
          </a>
          <MagneticButton href="#programs" className="px-5 py-2.5 text-sm">
            Book a Demo
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-slate-950/95 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-2xl px-3 py-2.5 text-sm font-medium ${
                    activeSection === item.href.replace('#', '')
                      ? 'bg-cyan-500/10 text-cyan-200'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <MagneticButton href="#programs" className="mt-2 w-full py-3" onClick={() => setIsOpen(false)}>
                Book a Demo
              </MagneticButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
