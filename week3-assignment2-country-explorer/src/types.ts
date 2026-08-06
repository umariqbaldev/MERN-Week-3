/**
 * Country — shape returned by the REST Countries API (filtered fields).
 *
 * API: https://restcountries.conventus.de/v3.1/all?fields=name,capital,population,region,flags,cca3
 */
export interface Country {
  name: { common: string; official: string };
  capital: string[];
  population: number;
  region: string;
  flags: { svg: string; png: string; alt?: string };
  cca3: string;
}

/** The six region-filter values the UI supports. */
export type Region = "All" | "Africa" | "Americas" | "Asia" | "Europe" | "Oceania";
