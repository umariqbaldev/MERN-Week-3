import type { Country } from "../types";
import { CountryCard } from "./CountryCard";

/**
 * CountryGrid — responsive Tailwind grid of CountryCards.
 *
 * Layout: 1 column on mobile → 2 on sm → 3 on md → 4 on lg/desktop.
 *
 * P8: Each card is keyed by `country.cca3` (stable, unique ISO code).
 * Index keys would reassign state when the filtered list shrinks — e.g.
 * an open menu on card 5 would jump to card 3 if two cards ahead of it
 * get filtered out.
 */

interface CountryGridProps {
  countries: Country[];
}

export function CountryGrid({ countries }: CountryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {countries.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </div>
  );
}
