import { useState } from "react";
import { FilterProvider, useFilter } from "./context/FilterContext";
import { useCountries } from "./hooks/useCountries";
import { applyFilters } from "./utils/filters";
import { SearchBar } from "./components/SearchBar";
import { RegionFilter } from "./components/RegionFilter";
import { CountryGrid } from "./components/CountryGrid";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import { EmptyState } from "./components/EmptyState";

// ── Practice problem components ──
import { P1MatchesNameDemo } from "./components/practice/P1MatchesNameDemo";
import { P2FormatPopulationDemo } from "./components/practice/P2FormatPopulationDemo";
import { P3StateMachineDemo } from "./components/practice/P3StateMachineDemo";
import { P4DeriveStateDemo } from "./components/practice/P4DeriveStateDemo";
import { P5FetchEffectDemo } from "./components/practice/P5FetchEffectDemo";
import { P6FilterContextDemo } from "./components/practice/P6FilterContextDemo";
import { P7ApplyFiltersDemo } from "./components/practice/P7ApplyFiltersDemo";
import { P8KeysDemo } from "./components/practice/P8KeysDemo";

/**
 * Week 3 — Assignment 2: Country Explorer
 *
 * SEVEN GRADED DELIVERABLES:
 *   1. Custom hook useCountries with exact { data, loading, error } contract
 *   2. Four distinct UI states: loading, error, empty, results
 *   3. Search box (client-side, case-insensitive)
 *   4. Region filter via React Context (FilterContext)
 *   5. useEffect fetches once on mount ([] deps), AbortController cleanup
 *   6. Country card: flag, name, capital, population (toLocaleString), region
 *   7. Responsive Tailwind grid (1 col mobile → 4 cols desktop)
 *
 * EIGHT PRACTICE PROBLEMS (P1–P8)
 */

/** Inner component that uses FilterContext (must be inside FilterProvider) */
function CountryExplorer() {
  const { data, loading, error } = useCountries();
  const { region } = useFilter();
  const [query, setQuery] = useState("");

  // Apply both filters (P7: region first, then name)
  const visible = applyFilters(data, { query, region });

  // Derive the current UI state (P4 pattern)
  const state = loading
    ? "loading"
    : error
      ? "error"
      : visible.length === 0
        ? "empty"
        : "results";

  return (
    <>
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
          Country Explorer
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Browse every country in the world — search by name, filter by region.
        </p>
      </header>

      {/* Controls */}
      <div className="mb-8 flex flex-col items-center gap-4">
        <SearchBar query={query} onQueryChange={setQuery} />
        <RegionFilter />
      </div>

      {/* Four distinct UI states */}
      {state === "loading" && <LoadingSpinner />}
      {state === "error" && <ErrorMessage message={error!} />}
      {state === "empty" && <EmptyState />}
      {state === "results" && <CountryGrid countries={visible} />}
    </>
  );
}

function App() {
  const [showPractice, setShowPractice] = useState(true);

  return (
    <FilterProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* ═══════════════════════════════════════════════════════
              GRADED ASSIGNMENT
              ═══════════════════════════════════════════════════════ */}
          <CountryExplorer />

          {/* ═══════════════════════════════════════════════════════
              PRACTICE PROBLEMS (P1–P8)
              ═══════════════════════════════════════════════════════ */}
          <div className="mt-16 border-t border-gray-300 pt-8 dark:border-gray-700">
            <h2
              className="cursor-pointer text-center text-2xl font-bold text-gray-900 dark:text-gray-100"
              onClick={() => setShowPractice((v) => !v)}
            >
              Practice Problems (P1–P8){" "}
              <span className="text-sm text-gray-500">
                {showPractice ? "▼ collapse" : "▶ expand"}
              </span>
            </h2>

            {showPractice && (
              <div className="mt-8 space-y-8">
                {/* ─── WARM-UP ─── */}
                <h3 className="text-lg font-semibold text-teal-600 dark:text-teal-400">
                  Warm-Up
                </h3>
                <P1MatchesNameDemo />
                <P2FormatPopulationDemo />

                {/* ─── CORE ─── */}
                <h3 className="text-lg font-semibold text-teal-600 dark:text-teal-400">
                  Core
                </h3>
                <P3StateMachineDemo />
                <P4DeriveStateDemo />
                <P5FetchEffectDemo />
                <P6FilterContextDemo />

                {/* ─── CHALLENGE ─── */}
                <h3 className="text-lg font-semibold text-teal-600 dark:text-teal-400">
                  Challenge
                </h3>
                <P7ApplyFiltersDemo />
                <P8KeysDemo />
              </div>
            )}
          </div>
        </div>
      </div>
    </FilterProvider>
  );
}

export default App;
