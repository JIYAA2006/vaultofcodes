import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300">
          <Home size={28} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">The page you are looking for may have moved or no longer exists.</p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
