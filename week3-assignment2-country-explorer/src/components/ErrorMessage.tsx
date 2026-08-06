/**
 * ErrorMessage — displayed when the fetch fails (e.g. broken URL, network error).
 */

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      className="mx-auto max-w-md rounded-lg border border-red-300 bg-red-50 p-6
                  text-center dark:border-red-800 dark:bg-red-900/20"
    >
      <p className="text-lg font-semibold text-red-700 dark:text-red-400">
        Something went wrong
      </p>
      <p className="mt-2 text-sm text-red-600 dark:text-red-300">{message}</p>
    </div>
  );
}
