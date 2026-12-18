import { Bookmark } from 'lucide-react';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'vaultofcodes-bookmarks';

function BookmarkButton({ opportunityId }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const savedBookmarks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    setBookmarked(savedBookmarks.includes(opportunityId));
  }, [opportunityId]);

  const toggleBookmark = () => {
    const savedBookmarks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const nextBookmarks = savedBookmarks.includes(opportunityId)
      ? savedBookmarks.filter((id) => id !== opportunityId)
      : [...savedBookmarks, opportunityId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBookmarks));
    setBookmarked(!bookmarked);
  };

  return (
    <button
      type="button"
      onClick={toggleBookmark}
      aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      className={`inline-flex items-center justify-center rounded-full border p-2 transition ${
        bookmarked
          ? 'border-cyan-500 bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300'
          : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
      }`}
    >
      <Bookmark size={16} className={bookmarked ? 'fill-current' : ''} />
    </button>
  );
}

export default BookmarkButton;
