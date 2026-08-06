/**
 * SearchBar — controlled text input for case-insensitive name search.
 *
 * The search box is client-side only; it does NOT re-fetch from the API.
 * Filtering happens in App by passing `query` to applyFilters.
 */

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export function SearchBar({ query, onQueryChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search countries by name..."
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5
                   text-gray-900 shadow-sm placeholder:text-gray-400
                   focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30
                   dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100
                   dark:placeholder:text-gray-500 dark:focus:border-teal-400"
      />
    </div>
  );
}
