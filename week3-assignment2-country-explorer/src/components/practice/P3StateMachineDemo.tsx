import { useState } from "react";

/**
 * P3 — Sketch the useCountries() state machine: what are all three
 * values (data, loading, error) in each of the four render states?
 */
export function P3StateMachineDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P3: useCountries() State Machine
      </h4>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-300 dark:border-gray-600">
              <th className="px-3 py-2 font-semibold text-gray-900 dark:text-gray-100">State</th>
              <th className="px-3 py-2 font-semibold text-gray-900 dark:text-gray-100">data</th>
              <th className="px-3 py-2 font-semibold text-gray-900 dark:text-gray-100">loading</th>
              <th className="px-3 py-2 font-semibold text-gray-900 dark:text-gray-100">error</th>
              <th className="px-3 py-2 font-semibold text-gray-900 dark:text-gray-100">UI shows</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <td className="px-3 py-2 font-medium">Loading</td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[]</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">true</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">null</code></td>
              <td className="px-3 py-2">Spinner</td>
            </tr>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <td className="px-3 py-2 font-medium">Error</td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[]</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">false</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">&quot;HTTP 404...&quot;</code></td>
              <td className="px-3 py-2">Error message</td>
            </tr>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <td className="px-3 py-2 font-medium">Empty</td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[]</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">false</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">null</code></td>
              <td className="px-3 py-2">&quot;No countries found&quot;</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-medium">Results</td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">[...250]</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">false</code></td>
              <td className="px-3 py-2"><code className="rounded bg-gray-100 px-1 dark:bg-gray-700">null</code></td>
              <td className="px-3 py-2">Country grid</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> &quot;Empty&quot; is <em>not</em> a fourth flag — it&apos;s the
        expression <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">!loading && !error && visible.length === 0</code>.
      </p>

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
            Is &quot;empty&quot; about the <em>fetched</em> list or the <em>filtered</em> list?
            Which one does the UI actually branch on?
          </p>
          <p className="mt-2">
            The UI branches on the <strong>filtered</strong> list. Even if the API returns 250
            countries (data is non-empty), a gibberish search query can make <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">visible.length === 0</code>.
            That&apos;s what the user sees as &quot;empty&quot;. The <em>fetched</em> list being
            empty (data.length === 0 after a successful fetch) is a theoretical edge case — the
            REST Countries API never returns an empty array for the &quot;all&quot; endpoint. But
            the filtered list being empty is a normal, frequent state the UI must handle gracefully.
          </p>
        </div>
      )}
    </div>
  );
}
