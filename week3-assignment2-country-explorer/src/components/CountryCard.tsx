import type { Country } from "../types";
import { formatPopulation } from "../utils/filters";

/**
 * CountryCard — renders a single country tile.
 *
 * Shows: flag, common name, capital, population (formatted via
 * toLocaleString / formatPopulation), and region.
 *
 * P8: keyed by `cca3` (unique ISO 3166-1 alpha-3 code) in the parent
 * grid — never by array index, which would corrupt DOM state when the
 * filtered list shrinks.
 */

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const { name, capital, population, region, flags } = country;

  return (
    <div
      className="overflow-hidden rounded-xl border border-gray-200 bg-white
                 shadow-sm transition-shadow hover:shadow-lg
                 dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Flag */}
      <img
        src={flags.svg}
        alt={flags.alt || `Flag of ${name.common}`}
        className="h-40 w-full object-cover"
        loading="lazy"
      />

      {/* Details */}
      <div className="p-4">
        <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
          {name.common}
        </h2>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-800 dark:text-gray-200">Capital: </span>
          {capital?.length ? capital.join(", ") : "N/A"}
        </p>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-800 dark:text-gray-200">Population: </span>
          {formatPopulation(population)}
        </p>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-800 dark:text-gray-200">Region: </span>
          {region}
        </p>
      </div>
    </div>
  );
}
