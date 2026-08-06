import { useState } from "react";
import { formatPopulation } from "../../utils/filters";

/**
 * P2 — formatPopulation(n): separator-grouped string via toLocaleString.
 */
export function P2FormatPopulationDemo() {
  const [input, setInput] = useState("1380004385");
  const [showDeeper, setShowDeeper] = useState(false);

  const num = Number(input);
  const formatted = isNaN(num) ? "Invalid number" : formatPopulation(num);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P2: formatPopulation(n)
      </h4>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a number..."
        className="mb-4 w-full max-w-sm rounded border border-gray-300 px-3 py-2
                   dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
      />

      <p className="text-sm text-gray-700 dark:text-gray-300">
        formatPopulation({input}) = <strong className="text-teal-600 dark:text-teal-400">{formatted}</strong>
      </p>

      <div className="mt-3 space-y-1 text-xs text-gray-500 dark:text-gray-400">
        <p><strong>CHECK:</strong> formatPopulation(1380004385) = <strong>"1,380,004,385"</strong> (contains grouping separators)</p>
        <p>formatPopulation(0) = <strong>"0"</strong></p>
        <p>formatPopulation(undefined) = <strong>"N/A"</strong></p>
      </div>

      {/* DEEPER */}
      <button
        onClick={() => setShowDeeper((v) => !v)}
        className="mt-4 text-sm font-medium text-teal-600 hover:underline dark:text-teal-400"
      >
        {showDeeper ? "Hide" : "Show"} DEEPER
      </button>

      {showDeeper && (
        <div className="mt-3 rounded-lg border-l-4 border-teal-500 bg-teal-50 p-4 text-sm text-gray-800 dark:bg-teal-900/20 dark:text-gray-200">
          <p className="font-semibold">
            For a country with an undefined population, where do you default it so the card never
            renders &quot;undefined&quot;?
          </p>
          <p className="mt-2">
            The default belongs in <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">formatPopulation</code> itself — not in the
            card component. If <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">n</code> is <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">undefined</code> or{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">null</code>, the function returns{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">&quot;N/A&quot;</code>. This way every consumer of the function gets the
            same safe fallback — the card never has to worry about it, and you can&apos;t forget the
            check in a second consumer later.
          </p>
        </div>
      )}
    </div>
  );
}
