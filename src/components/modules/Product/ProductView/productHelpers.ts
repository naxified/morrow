import { MEDIA } from "@/data/media";
import { LIFE, type ContentKind } from "@/data/productContent";
import { roastLabel } from "@/lib/product";
import type { Product, ProductSize } from "@/types/product.types";

export function contentKind(p: Product): ContentKind {
  if (p.unit === "tea") return "tea";
  if (p.unit === "pods") return "pods";
  return p.cat === "flavored" ? "flavored" : "coffee";
}

export function guideKind(p: Product): "coffee" | "pods" | "tea" {
  return p.unit ?? "coffee";
}

export interface GalleryImage {
  src: string;
  /** cover for photos, contain for the cut-out on its colour */
  fit: "cover" | "contain";
  bg: string;
  label: string;
}

/** Studio shots of the bag, then two lifestyle photos that match its style. */
export function galleryFor(p: Product): GalleryImage[] {
  const life = LIFE[p.cat === "single" ? "single" : p.roast === 5 ? "dark" : p.cat] ?? LIFE.blends;
  const studio = "var(--color-tile)";
  return [
    { src: p.images.img, fit: "cover", bg: studio, label: `${p.name} bag, front` },
    { src: p.images.back, fit: "cover", bg: studio, label: `${p.name} bag, back with brewing guide` },
    { src: p.images.tint, fit: "cover", bg: studio, label: `${p.name} bag on a colored background` },
    { src: p.images.flat, fit: "cover", bg: studio, label: `${p.name} bag lying flat` },
    { src: p.images.cut, fit: "contain", bg: p.bg, label: `${p.name} bag on a ${p.name} color background` },
    { src: MEDIA[life[0]], fit: "cover", bg: studio, label: life[2] },
    { src: MEDIA[life[1]], fit: "cover", bg: studio, label: life[3] },
  ];
}

const CUPS: Record<string, number> = { "12oz": 22, "2lb": 60, "5lb": 150, "3oz": 40, "8oz": 110 };

/** Rough cost per cup or per pod, so bigger sizes show their value. */
export function perUnit(p: Product, size: ProductSize, price: number): string {
  if (p.unit === "pods") return `$${(price / parseInt(size.id, 10)).toFixed(2)} per pod`;
  return `About $${(price / CUPS[size.id]).toFixed(2)} a cup`;
}

/** The three facts under the description: origin or brewer, roast or caffeine, process or style. */
export function specs(p: Product): [string, string][] {
  if (p.unit === "tea") {
    return [
      ["Origin", p.origin],
      ["Caffeine", p.id === "chamomile" ? "None" : "Medium"],
      ["Style", p.process],
    ];
  }
  if (p.unit === "pods") {
    return [
      ["Brewer", "Most single-serve"],
      ["Roast", roastLabel(p.roast)],
      ["Pods", "Compostable"],
    ];
  }
  return [
    ["Origin", p.origin],
    ["Roast", roastLabel(p.roast)],
    ["Process", p.process],
  ];
}

export function sizeNote(p: Product): string {
  if (p.unit === "pods") return "Bigger boxes cost less per pod";
  if (p.unit === "tea") return "About 40 cups per 3 oz";
  return "12 oz makes about 22 cups";
}

export const CATEGORY_LABEL: Record<Product["cat"], string> = {
  blends: "Blends",
  single: "Single origin",
  flavored: "Flavored coffee",
  pods: "Coffee pods",
  tea: "Tea",
};
