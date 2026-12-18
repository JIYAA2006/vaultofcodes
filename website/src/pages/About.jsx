import { useEffect, useState } from 'react';
import { ArrowRight, BriefcaseBusiness, Compass, Lightbulb, Rocket, Target, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMMUNITY_STATS, FEATURE_CARDS, MILESTONES, TEAM_MEMBERS, WHY_CHOOSE_US } from '../data/constants';

const ICON_MAP = {
  Code2: BriefcaseBusiness,
  BriefcaseBusiness,
  Rocket,
  Presentation: Compass,
  Users,
  TrendingUp,
  BookOpen: Lightbulb,
  Target,
  FolderKanban: Rocket,
  Award: Target,
  UsersRound: Users,
  ArrowUpRight: ArrowRight,
};

function StatCounter({ value, suffix = '', label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const numericValue = Number.parseInt(value.replace(/[^\d]/g, ''), 10) || 0;
    let start = 0;
    const duration = 1200;
    const stepTime = 25;
    const totalSteps = duration / stepTime;
    const increment = numericValue / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      setCount((previous) => {
        if (previous >= numericValue) {
          clearInterval(timer);
          return numericValue;
        }
        return Math.min(previous + increment, numericValue);
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{Math.round(count)}{suffix}</div>
      <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</div>
    </div>
  );
}

function About() {
  return (
    <div className="pb-20">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-[1.5rem]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                alt="Students collaborating in a modern tech learning environment"
                className="h-[420px] w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">About VaultofCodes</p>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Building future-ready learners and creators.
              </h1>
              <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
                VaultofCodes is a fictional technology learning company designed to help students and aspiring professionals build job-relevant skills in software, product thinking, and career execution.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                We blend hands-on projects, guided mentorship, workshops, and internship opportunities to create a learning experience that feels practical, supportive, and career-driven.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="text-2xl font-black text-slate-900 dark:text-white">6+</div>
                  <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">learning tracks</div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="text-2xl font-black text-slate-900 dark:text-white">24/7</div>
                  <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">community support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about-intro" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Our story</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">A fictional journey that started small and grew with purpose.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {MILESTONES.map((milestone) => (
            <div key={milestone.year} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-lg font-black text-cyan-600 dark:text-cyan-300">{milestone.year}</div>
              <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">{milestone.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{milestone.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 inline-flex rounded-full bg-cyan-100 p-3 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Mission</h3>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              To democratize technology education and give learners the hands-on experience, mentorship, and confidence they need to thrive in modern careers.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 inline-flex rounded-full bg-violet-100 p-3 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
              <Compass size={24} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Vision</h3>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              To create a future where aspiring builders can learn from real projects, receive meaningful guidance, and turn passion into long-term careers.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">What we do</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">A complete learning ecosystem for digital careers.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {FEATURE_CARDS.map((card) => {
            const Icon = ICON_MAP[card.icon] || Target;
            return (
              <div key={card.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 inline-flex rounded-xl bg-cyan-100 p-3 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
                  <Icon size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{card.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Why choose us</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">A supportive ecosystem designed for growth.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon] || Target;
            return (
              <div key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 inline-flex rounded-xl bg-violet-100 p-3 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Sample demo stats</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Fictional numbers for demonstration purposes.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {COMMUNITY_STATS.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} suffix={stat.value.includes('+') ? '+' : ''} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Leadership</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Meet the minds behind the experience.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
              <div className="p-5">
                <div className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</div>
                <div className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-300">{member.role}</div>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1fr_1.1fr] lg:p-10">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
            alt="Students in a collaborative community space"
            className="h-full min-h-[280px] w-full rounded-[1.5rem] object-cover"
          />
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">Community</p>
            <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Join a learning community that keeps momentum high.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              Daily support, peer collaboration, guidance, and encouragement help learners stay motivated while building confidence and technical skill.
            </p>
            <Link to="/careers" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-cyan-600 dark:hover:bg-cyan-500">
              Join Our Community <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-cyan-900 to-violet-900 p-8 text-center text-white shadow-xl shadow-cyan-900/20 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Ready to build?</p>
          <h2 className="mt-4 text-3xl font-black sm:text-5xl">Ready to Build Your Future?</h2>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/careers" className="btn-primary bg-white text-slate-900 hover:bg-slate-100">
              Explore Careers
            </Link>
            <Link to="/about" className="btn-secondary border-white bg-transparent text-white hover:bg-white/10">
              Join Our Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
