import { useFilter } from "../context/FilterContext";
import type { Region } from "../types";

const REGIONS: Region[] = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

/**
 * RegionFilter — reads and writes the region via FilterContext.
 * No region prop is passed down — this is the Context consumer (P6).
 */
export function RegionFilter() {
  const { region, setRegion } = useFilter();

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {REGIONS.map((r) => (
        <button
          key={r}
          onClick={() => setRegion(r)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors
            ${
              region === r
                ? "bg-teal-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
