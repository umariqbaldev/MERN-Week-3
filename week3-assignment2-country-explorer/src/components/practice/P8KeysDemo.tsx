import { useState } from "react";

/**
 * P8 — Reason about keys: what stable key does each card use, and why
 * would an index key break when the filter shrinks the visible set?
 */
export function P8KeysDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P8: Stable Keys vs. Index Keys
      </h4>

      <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
        <p>
          <strong>Our key:</strong>{" "}
          <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">country.cca3</code> — the ISO 3166-1
          alpha-3 code (e.g. &quot;USA&quot;, &quot;DEU&quot;, &quot;CHN&quot;). It&apos;s unique per country and
          never changes, regardless of filtering or sorting.
        </p>

        <p>
          <strong>Why index keys break:</strong> Suppose the grid shows [USA=0, DEU=1, CHN=2].
          The user types &quot;ch&quot; and now only [CHN] is visible. With index keys:
        </p>

        <ul className="ml-5 list-disc space-y-1">
          <li>Before: USA=key:0, DEU=key:1, CHN=key:2</li>
          <li>After: CHN=key:0</li>
          <li>React sees key:0 still exists → reuses USA&apos;s DOM node for CHN → any local state
            (open menus, animations, scroll position) from USA leaks into CHN&apos;s card.</li>
        </ul>

        <p>
          With <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">cca3</code> keys: CHN=key:&quot;CHN&quot;
          before and after. React correctly identifies it, preserves its state, and unmounts USA and DEU.
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          <strong>CHECK:</strong> Filtering from all countries down to one and back leaves each
          card keyed by its <code className="rounded bg-gray-100 px-1 dark:bg-gray-700">cca3</code>, unchanged;
          index keys would reassign keys as the set shrinks.
        </p>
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
            Two countries can&apos;t share a <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">cca3</code>, but what if the API
            ever returned a missing code?
          </p>
          <p className="mt-2">
            If a country has no <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">cca3</code> (empty string or missing), you
            have two safe options:
          </p>
          <p className="mt-2">
            <strong>1. Fallback key:</strong> Use{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">country.cca3 || country.name.common</code> — the common name
            is unique enough in practice (no two countries share an English common name).
          </p>
          <p className="mt-2">
            <strong>2. Filter it out:</strong> A country without a code is likely a malformed API
            entry. Filtering it from the data before rendering avoids the key problem entirely and
            prevents displaying broken data to the user.
          </p>
          <p className="mt-2">
            In either case, index keys are still wrong — even a rare fallback to{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">name.common</code> is better than an
            index that reassigns identity on every filter change.
          </p>
        </div>
      )}
    </div>
  );
}
