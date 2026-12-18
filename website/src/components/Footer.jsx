import { ArrowUpRight, BriefcaseBusiness, Globe, Mail, Sparkles } from 'lucide-react';

const footerColumns = [
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact'],
  },
  {
    title: 'Programs',
    links: ['Web Development', 'Python', 'AI', 'Cybersecurity'],
  },
  {
    title: 'Software',
    links: ['VaultVerify', 'VaultCareer', 'VaultHire', 'VaultLabs'],
  },
  {
    title: 'Resources',
    links: ['Free Tests', 'Workshops', 'Blog', 'Learning Resources'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms', 'Cookie Policy'],
  },
];

const socials = [
  { label: 'LinkedIn', icon: BriefcaseBusiness },
  { label: 'Global', icon: Globe },
  { label: 'Mail', icon: Mail },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500 text-lg font-black text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.45)]">
                V
              </div>
              <div>
                <div className="text-lg font-black tracking-tight text-white">VaultofCodes</div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Learn. Build. Grow.</div>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              VaultofCodes blends technology education, software innovation, and career-focused experiences for modern builders.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/50 hover:text-white"
                >
                  {label === 'Global' ? <Globe className="h-4 w-4" /> : label === 'Mail' ? <Mail className="h-4 w-4" /> : <BriefcaseBusiness className="h-4 w-4" />}
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#contact" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VaultofCodes. All rights reserved.</p>
          <p>Built for learning, building, and launching in tech.</p>
        </div>
      </div>
    </footer>
  );
}
