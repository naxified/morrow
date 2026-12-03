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

export interface CollectionInfo {
  title: string;
  eyebrow: string;
  lead: string;
  /** Colour of the bag stack panel, lightened with tint() */
  bg: string;
}

export const COLLECTION_INFO: Record<Collection, CollectionInfo> = {
  all: {
    title: "Shop all",
    eyebrow: "Coffee, pods and tea",
    lead: "Every coffee, pod and tea we make. Roasted every Tuesday and shipped within 48 hours.",
    bg: "#F2683A",
  },
  blends: {
    title: "Blends",
    eyebrow: "Balanced and dependable",
    lead: "Smooth, easy-drinking coffee that works in any brewer, with or without milk.",
    bg: "#F2683A",
  },
  single: {
    title: "Single origin",
    eyebrow: "One farm region, one story",
    lead: "Coffee from one place, roasted light enough to taste where it comes from.",
    bg: "#7F63D6",
  },
  flavored: {
    title: "Flavored",
    eyebrow: "Natural flavors, zero sugar",
    lead: "Real coffee with natural flavors. No sugar, no syrups, no calories.",
    bg: "#D98A3F",
  },
  pods: {
    title: "Coffee pods",
    eyebrow: "Fits most single-serve brewers",
    lead: "Our best sellers in compostable pods. Same fresh taste at the push of a button.",
    bg: "#16161C",
  },
  tea: { title: "Tea", eyebrow: "Loose leaf, packed fresh", lead: "Black and herbal teas with whole spices and flowers. Nothing artificial.", bg: "#F4C238" },
  fairtrade: {
    title: "Fairtrade",
    eyebrow: "Fairly paid, fully traced",
    lead: "Coffees from Fairtrade co-ops, bought above the Fairtrade minimum price.",
    bg: "#1F6E52",
  },
  africa: { title: "Africa", eyebrow: "Bright, floral, fruity", lead: "Juicy, floral coffees from smallholder farms in East Africa.", bg: "#7F63D6" },
  "south-america": {
    title: "South America",
    eyebrow: "Sweet, nutty, chocolatey",
    lead: "Caramel, cocoa and nuts. The classic, comforting cup.",
    bg: "#1F6E52",
  },
};

export function isCollection(v: unknown): v is Collection {
  return typeof v === "string" && v in COLLECTION_INFO;
}
