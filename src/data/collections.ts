import type { Collection } from "@/types/product.types";
import { PRODUCTS } from "./products";

export const COLLECTIONS: { id: Collection; label: string }[] = [
  { id: "all", label: "Shop all" },
  { id: "blends", label: "Blends" },
  { id: "single", label: "Single origin" },
  { id: "flavored", label: "Flavored coffee" },
  { id: "pods", label: "Coffee pods" },
  { id: "tea", label: "Tea" },
  { id: "fairtrade", label: "Fairtrade" },
];

export const COLLECTION_LABEL: Record<Collection, string> = {
  all: "Shop all",
  blends: "Blends",
  single: "Single origin",
  flavored: "Flavored coffee",
  pods: "Coffee pods",
  tea: "Tea",
  fairtrade: "Fairtrade",
  "south-america": "South America",
  africa: "Africa",
};

export function inCollection(col: Collection) {
  return PRODUCTS.filter((p) => col === "all" || p.col.includes(col));
}

export function countIn(col: Collection): number {
  return inCollection(col).length;
}
