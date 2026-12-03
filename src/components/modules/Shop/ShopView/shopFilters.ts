import type { Product } from "@/types/product.types";

export type FilterGroup = "types" | "roasts" | "prices" | "more";
export type Filters = Record<FilterGroup, string[]>;
export type SortId = "featured" | "best" | "az" | "low" | "high" | "new";

export const NO_FILTERS: Filters = { types: [], roasts: [], prices: [], more: [] };

export const FILTER_OPTIONS: Record<FilterGroup, { title: string; opts: [string, string][] }> = {
  types: {
    title: "Product type",
    opts: [
      ["bean", "Whole bean coffee"],
      ["pods", "Coffee pods"],
      ["tea", "Loose leaf tea"],
    ],
  },
  roasts: {
    title: "Roast level",
    opts: [
      ["light", "Light"],
      ["medium", "Medium"],
      ["dark", "Dark"],
    ],
  },
  prices: {
    title: "Price",
    opts: [
      ["u16", "Under $16"],
      ["16-20", "$16 to $20"],
      ["o20", "Over $20"],
    ],
  },
  more: {
    title: "Good to know",
    opts: [
      ["fair", "Fairtrade"],
      ["flav", "Flavored, zero sugar"],
      ["decaf", "Decaf or caffeine free"],
      ["isnew", "New arrivals"],
    ],
  },
};

/** Labels for the removable chips above the grid. */
export const ACTIVE_LABEL: Record<string, string> = {
  bean: "Whole bean coffee",
  pods: "Coffee pods",
  tea: "Loose leaf tea",
  light: "Light roast",
  medium: "Medium roast",
  dark: "Dark roast",
  u16: "Under $16",
  "16-20": "$16 to $20",
  o20: "Over $20",
  fair: "Fairtrade",
  flav: "Flavored, zero sugar",
  isnew: "New arrivals",
  decaf: "Decaf or caffeine free",
};

export const SORTS: [SortId, string][] = [
  ["featured", "Featured"],
  ["best", "Best selling"],
  ["az", "Alphabetical, A to Z"],
  ["low", "Price, low to high"],
  ["high", "Price, high to low"],
  ["new", "Newest"],
];

const typeOf = (p: Product) => (p.unit === "pods" ? "pods" : p.unit === "tea" ? "tea" : "bean");
const roastOf = (p: Product) => (p.roast === 0 ? "" : p.roast <= 2 ? "light" : p.roast <= 3 ? "medium" : "dark");
const priceOf = (p: Product) => (p.price < 16 ? "u16" : p.price <= 20 ? "16-20" : "o20");

function moreOf(p: Product): string[] {
  const out: string[] = [];
  if (p.col.includes("fairtrade")) out.push("fair");
  if (p.cat === "flavored") out.push("flav");
  if (p.isNew) out.push("isnew");
  if (p.id === "decaf" || p.id === "chamomile") out.push("decaf");
  return out;
}

/** Does a product belong to this option of a filter group? */
export function hasOption(p: Product, group: FilterGroup, opt: string): boolean {
  if (group === "types") return typeOf(p) === opt;
  if (group === "roasts") return roastOf(p) === opt;
  if (group === "prices") return priceOf(p) === opt;
  return moreOf(p).includes(opt);
}

/**
 * Inside a group any ticked option matches; across groups all must match.
 * "Good to know" needs every ticked option. `skip` ignores one group so its own counts stay useful.
 */
export function passes(p: Product, f: Filters, skip?: FilterGroup): boolean {
  for (const g of ["types", "roasts", "prices"] as const) {
    if (g !== skip && f[g].length && !f[g].some((o) => hasOption(p, g, o))) return false;
  }
  if (skip !== "more" && !f.more.every((o) => hasOption(p, "more", o))) return false;
  return true;
}

const BY: Record<SortId, (a: Product, b: Product) => number> = {
  featured: (a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0),
  best: (a, b) => b.reviews - a.reviews,
  az: (a, b) => a.name.localeCompare(b.name),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
};

export function sortProducts(list: Product[], sort: SortId): Product[] {
  return [...list].sort(BY[sort]);
}
