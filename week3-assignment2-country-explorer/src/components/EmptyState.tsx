/**
 * EmptyState — displayed when filters produce zero matches
 * (e.g. gibberish search query).
 */
export function EmptyState() {
  return (
    <div className="py-16 text-center">
      <p className="text-xl font-medium text-gray-500 dark:text-gray-400">
        No countries found
      </p>
      <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">
        Try a different search term or region filter.
      </p>
    </div>
  );
}
