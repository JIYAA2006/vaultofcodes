import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const features = [
  'Career-focused learning roadmaps',
  'Project-based workshops and internships',
  'Career mentorship and portfolio guidance',
];

function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Why VaultofCodes</p>
            <h2 className="mt-4 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">
              Learn with projects, not just lectures.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              Our programs are designed for students and early-career professionals to gain real-world confidence through skill-first learning and practical implementation.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                  <CheckCircle2 size={18} className="text-emerald-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-gradient-to-br from-cyan-500 to-violet-600 p-8 text-white shadow-xl shadow-cyan-500/20">
            <p className="text-sm uppercase tracking-[0.22em] text-cyan-100">Student outcomes</p>
            <div className="mt-6 space-y-6">
              <div>
                <div className="text-4xl font-black">10k+</div>
                <div className="text-cyan-100">students reached</div>
              </div>
              <div>
                <div className="text-4xl font-black">92%</div>
                <div className="text-cyan-100">skill confidence boost</div>
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
