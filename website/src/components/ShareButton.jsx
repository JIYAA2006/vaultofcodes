import { Share2 } from 'lucide-react';
import { useState } from 'react';

function ShareButton({ opportunityTitle, opportunityId }) {
  const [message, setMessage] = useState('');

  const handleShare = async () => {
    const url = `${window.location.origin}/careers/${opportunityId}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: opportunityTitle,
          text: `Check out this opportunity: ${opportunityTitle}`,
          url,
        });
        return;
      }

      await navigator.clipboard.writeText(url);
      setMessage('Link copied!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      setMessage('Unable to share right now.');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-cyan-400 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      >
        <Share2 size={16} /> Share
      </button>
      {message && <span className="text-sm text-emerald-600 dark:text-emerald-400">{message}</span>}
    </div>
  );
}

export default ShareButton;
