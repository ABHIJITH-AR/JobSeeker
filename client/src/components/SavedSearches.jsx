import { Link } from 'react-router-dom';
import { Bookmark, Search, X } from 'lucide-react';

export default function SavedSearches({ searches = [], onRemove, onClear, className = '' }) {
  if (!searches.length) return null;

  return (
    <section className={`rounded-xl border border-line bg-skysoft/50 p-4 ${className}`} aria-label="Saved searches">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted">
          <Bookmark className="h-3.5 w-3.5 text-brand" />
          Saved searches
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-brand transition hover:text-brandDark"
        >
          Clear all
        </button>
      </div>

      <ul className="mt-3 flex flex-wrap gap-2">
        {searches.map((search) => (
          <li
            key={search.id}
            className="inline-flex max-w-full items-center overflow-hidden rounded-full border border-line bg-white text-xs font-semibold text-ink shadow-soft transition hover:border-brand/40"
          >
            <Link
              to={search.path}
              className="inline-flex min-w-0 items-center gap-1.5 py-1.5 pl-3 pr-2 hover:text-brand"
              title={`Run saved search: ${search.label}`}
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-brand" />
              <span className="max-w-[220px] truncate">{search.label}</span>
            </Link>
            <button
              type="button"
              onClick={() => onRemove(search.path)}
              className="mr-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-red-50 hover:text-red-600"
              aria-label={`Remove saved search ${search.label}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
