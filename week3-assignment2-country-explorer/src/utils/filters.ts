import type { Country, Region } from "../types";

/**
 * matchesName — P1: case-insensitive substring match on the common name.
 * An empty / whitespace-only query matches everything.
 */
export function matchesName(country: Country, query: string): boolean {
  const trimmed = query.trim().toLowerCase();
  if (trimmed === "") return true;
  return country.name.common.toLowerCase().includes(trimmed);
}

/**
 * formatPopulation — P2: separator-grouped string via toLocaleString.
 * Returns "0" for 0, and a sensible default for undefined/NaN.
 */
export function formatPopulation(n: number | undefined): string {
  if (n === undefined || n === null) return "N/A";
  return n.toLocaleString();
}

/**
 * deriveState — P4: turns { data, loading, error, query } into a single
 * discriminant so JSX can use a clean switch instead of nested ternaries.
 *
 * Order matters (DEEPER P4): loading must be checked first because the
 * other flags are stale while loading is true. Error must come before
 * empty because an error with data:[] should show the error, not "empty".
 */
export function deriveState({
  data,
  loading,
  error,
  query,
}: {
  data: Country[];
  loading: boolean;
  error: string | null;
  query: string;
}): "loading" | "error" | "empty" | "results" {
  if (loading) return "loading";
  if (error) return "error";

  // Apply filters to check if anything is visible
  const visible = data.filter((c) => matchesName(c, query));
  if (visible.length === 0) return "empty";
  return "results";
}

/**
 * applyFilters — P7: compose region filter then name filter.
 * Region "All" passes everything through; then matchesName narrows by query.
 *
 * DEEPER P7: filter order doesn't change the result (intersection is
 * commutative), but region-first is faster when the region narrows the
 * set significantly before the more expensive string match runs.
 */
export function applyFilters(
  countries: Country[],
  { query, region }: { query: string; region: Region }
): Country[] {
  let visible = countries;

  // Region filter first (cheap comparison)
  if (region !== "All") {
    visible = visible.filter((c) => c.region === region);
  }

  // Then name filter
  visible = visible.filter((c) => matchesName(c, query));

  return visible;
}
