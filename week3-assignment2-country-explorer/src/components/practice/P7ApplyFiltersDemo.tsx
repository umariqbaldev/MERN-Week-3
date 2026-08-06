import { useState } from "react";
import { applyFilters } from "../../utils/filters";
import type { Country } from "../../types";

/**
 * P7 — applyFilters(countries, { query, region }): compose region filter
 * then name filter, returning the visible list.
 */

const testData: Country[] = [
  { name: { common: "Chad", official: "" }, capital: ["N'Djamena"], population: 16425864, region: "Africa", flags: { svg: "", png: "" }, cca3: "TCD" },
  { name: { common: "China", official: "" }, capital: ["Beijing"], population: 1402112000, region: "Asia", flags: { svg: "", png: "" }, cca3: "CHN" },
  { name: { common: "Chile", official: "" }, capital: ["Santiago"], population: 19116209, region: "Americas", flags: { svg: "", png: "" }, cca3: "CHL" },
  { name: { common: "Germany", official: "" }, capital: ["Berlin"], population: 83240525, region: "Europe", flags: { svg: "", png: "" }, cca3: "DEU" },
];

export function P7ApplyFiltersDemo() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [showDeeper, setShowDeeper] = useState(false);

  const visible = applyFilters(testData, {
    query,
    region: region as "All" | "Africa" | "Americas" | "Asia" | "Europe" | "Oceania",
  });

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <h4 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        P7: applyFilters() — Compose Filters
      </h4>

      <div className="mb-4 flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Query (e.g. "ch")'
          className="rounded border border-gray-300 px-3 py-1.5 text-sm
                     dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        />
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm
                     dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
        >
          <option>All</option>
          <option>Africa</option>
          <option>Americas</option>
          <option>Asia</option>
          <option>Europe</option>
          <option>Oceania</option>
        </select>
      </div>

      <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">
        Visible ({visible.length}): {visible.map((c) => c.name.common).join(", ") || "(none)"}
      </p>

      <p className="text-xs text-gray-500 dark:text-gray-400">
        <strong>CHECK:</strong> region:&apos;All&apos; + empty query returns all 4;
        a gibberish query returns []; every returned country has a non-empty flag URL and name.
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
            Does filter <em>order</em> change the result or only performance? Prove your answer.
          </p>
          <p className="mt-2">
            <strong>Result is identical regardless of order.</strong> Filtering is set intersection,
            and intersection is commutative: <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">A ∩ B === B ∩ A</code>. A country
            either matches <em>both</em> region AND name, or it doesn&apos;t — the order you check
            those conditions doesn&apos;t change the final set.
          </p>
          <p className="mt-2">
            <strong>Performance differs.</strong> Region-first is cheaper when a specific region is
            selected: it narrows 250 countries to ~50 before running the more expensive{" "}
            <code className="rounded bg-gray-200 px-1 dark:bg-gray-700">toLowerCase().includes()</code> string comparison
            on each survivor. Name-first does the expensive string match on all 250, then filters
            by region. The savings are small for 250 items but the habit scales.
          </p>
        </div>
      )}
    </div>
  );
}
