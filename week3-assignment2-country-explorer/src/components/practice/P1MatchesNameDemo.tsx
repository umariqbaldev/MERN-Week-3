import { useState } from "react";
import { matchesName } from "../../utils/filters";
import type { Country } from "../../types";

/**
 * P1 — matchesName(country, query): case-insensitive substring match
 * on the common name; an empty query matches everything.
 */

// Test data
const testCountries: Pick<Country, "name">[] = [
  { name: { common: "Chad", official: "Republic of Chad" } },
  { name: { common: "Germany", official: "Federal Republic of Germany" } },
  { name: { common: "China", official: "People's Republic of China" } },
];

export function P1MatchesNameDemo() {
  const [query, setQuery] = useState("");
  const [showDeeper, setShowDeeper] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P1: matchesName(country, query)
      </h4>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='Try "ch", "Germany", or "" (empty)...'
        className="mb-4 w-full max-w-sm rounded border border-gray-300 px-3 py-2
                   dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
      />

      <div className="space-y-1 text-sm">
        {testCountries.map((c) => (
          <p key={c.name.common} className="text-gray-700 dark:text-gray-300">
            matchesName({`{name:{common:'${c.name.common}'}}`}, &quot;{query}&quot;) ={" "}
            <strong className={matchesName(c as Country, query) ? "text-green-600" : "text-red-500"}>
              {String(matchesName(c as Country, query))}
            </strong>
          </p>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> matchesName(&#123;name:&#123;common:&apos;Chad&apos;&#125;&#125;, &apos;ch&apos;) is{" "}
        <strong>true</strong>; matchesName(x, &apos;&apos;) is <strong>true</strong> for all; a gibberish
        query is <strong>false</strong> for all.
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
            Should the query be trimmed before matching? Decide the contract and justify it.
          </p>
          <p className="mt-2">
            <strong>Yes — trim it.</strong> The contract should be: <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">query.trim().toLowerCase()</code>.
            Leading/trailing whitespace is almost always accidental (a user pasting " Chad " from a
            spreadsheet), and matching on invisible characters would produce a confusing "no results"
            for a query that visually looks valid. Trimming makes the function behave the way a user
            expects. We do <em>not</em> collapse interior spaces, though — "Timor Leste" is
            different from "TimorLeste", and that distinction is intentional.
          </p>
        </div>
      )}
    </div>
  );
}
