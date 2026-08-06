import { useState } from "react";
import { deriveState } from "../../utils/filters";
import type { Country } from "../../types";

/**
 * P4 — deriveState({ data, loading, error, query }) returning
 * 'loading' | 'error' | 'empty' | 'results' as one computed value.
 */

const sampleCountry: Country = {
  name: { common: "Chad", official: "Republic of Chad" },
  capital: ["N'Djamena"],
  population: 16425864,
  region: "Africa",
  flags: { svg: "", png: "" },
  cca3: "TCD",
};

export function P4DeriveStateDemo() {
  const [showDeeper, setShowDeeper] = useState(false);

  const cases = [
    { label: "Loading", args: { data: [] as Country[], loading: true, error: null, query: "" } },
    { label: "Error", args: { data: [] as Country[], loading: false, error: "HTTP 404: Not Found", query: "" } },
    { label: "Empty (gibberish query)", args: { data: [sampleCountry], loading: false, error: null, query: "xyzzyplugh" } },
    { label: "Results", args: { data: [sampleCountry], loading: false, error: null, query: "" } },
  ];

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P4: deriveState()
      </h4>

      <div className="space-y-2 text-sm">
        {cases.map((c) => (
          <p key={c.label} className="text-gray-700 dark:text-gray-300">
            <strong>{c.label}:</strong> deriveState(&#123;loading:{String(c.args.loading)}, ...&#125;) ={" "}
            <code className="rounded bg-gray-100 px-1 font-bold text-teal-600 dark:bg-gray-700 dark:text-teal-400">
              &quot;{deriveState(c.args)}&quot;
            </code>
          </p>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> deriveState(&#123;loading:true, ...&#125;) === &apos;loading&apos;; a gibberish
        query over non-empty data &rarr; &apos;empty&apos;; a broken fetch &rarr; &apos;error&apos;.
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
            Order matters — why must <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">loading</code> be checked before{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">error</code> and{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">empty</code>?
          </p>
          <p className="mt-2">
            While <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">loading</code> is <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">true</code>, the other values
            are <strong>stale</strong> — they still hold whatever was set before the current fetch started.
            Checking <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">error</code> or <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">data.length</code> first
            would flash old content (the previous error, or a lingering empty state) for one render before
            the fetch finishes. The loading flag is the only reliable indicator of &quot;we don&apos;t know
            yet&quot;, so it must win. Similarly, <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">error</code> must come before{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">empty</code> — a failed fetch with{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">data:[]</code> should show the error message, not &quot;no countries found&quot;.
          </p>
        </div>
      )}
    </div>
  );
}
