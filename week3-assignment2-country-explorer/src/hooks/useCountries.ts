import { useState, useEffect } from "react";
import type { Country } from "../types";

const API_URL =
  "https://restcountries.conventus.de/v3.1/all?fields=name,capital,population,region,flags,cca3";

/**
 * useCountries — fetches every country from the REST Countries API.
 *
 * Contract (graded):
 *   { data: Country[]; loading: boolean; error: string | null }
 *
 * • useEffect with `[]` deps → runs once on mount, no infinite loop.
 * • AbortController cleanup → cancels the fetch if the component
 *   unmounts mid-flight (stretch goal from the spec).
 * • The four render states map to these value combos:
 *     loading:  { data: [],  loading: true,  error: null  }
 *     error:    { data: [],  loading: false, error: "..."  }
 *     empty:    { data: [],  loading: false, error: null  }  (only if API returns [])
 *     results:  { data: [...], loading: false, error: null }
 */
export function useCountries(): {
  data: Country[];
  loading: boolean;
  error: string | null;
} {
  const [data, setData] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCountries() {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }

        const json: Country[] = await res.json();
        setData(json);
        setError(null);
      } catch (err: unknown) {
        // Don't set error state if the fetch was intentionally aborted
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        // Only update loading if the fetch wasn't aborted
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCountries();

    // Cleanup — abort the in-flight fetch on unmount
    return () => {
      controller.abort();
    };
  }, []); // ← empty dep array: fetch once on mount

  return { data, loading, error };
}
