import { createContext, useContext, useState } from "react";
import type { Region } from "../types";

/**
 * FilterContext — provides { region, setRegion } to any descendant
 * without prop-drilling.
 *
 * P6 spec: the provider holds { region, setRegion }; a deeply-nested
 * card reads `region` via useContext(FilterContext) with zero region
 * props passed down the tree.
 *
 * If a consumer renders outside the provider, we throw a helpful error
 * instead of failing silently (DEEPER P6).
 */

interface FilterContextValue {
  region: Region;
  setRegion: (region: Region) => void;
}

const FilterContext = createContext<FilterContextValue | null>(null);

/**
 * useFilter — convenience hook that reads FilterContext and throws
 * if used outside the provider.
 */
export function useFilter(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) {
    throw new Error(
      "useFilter must be used inside <FilterProvider>. " +
        "Wrap your component tree with <FilterProvider> in App."
    );
  }
  return ctx;
}

/**
 * FilterProvider — wraps the app and owns the region state.
 */
export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegion] = useState<Region>("All");

  return (
    <FilterContext.Provider value={{ region, setRegion }}>
      {children}
    </FilterContext.Provider>
  );
}
