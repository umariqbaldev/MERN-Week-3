/**
 * LoadingSpinner — displayed while useCountries is fetching.
 */
export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300
                    border-t-teal-600 dark:border-gray-600 dark:border-t-teal-400"
      />
      <p className="mt-4 text-gray-600 dark:text-gray-400">Loading countries...</p>
    </div>
  );
}
