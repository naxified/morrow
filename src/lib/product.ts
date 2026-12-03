import type { Product } from "@/types/product.types";

const ROAST = ["", "Light", "Light-medium", "Medium", "Medium-dark", "Dark"];

export function roastLabel(roast: number): string {
  return ROAST[roast] ?? "";
}

/** The short line under a product name: "House Blend · Medium roast". */
export function subLine(p: Product): string {
  if (p.unit === "tea") return `${p.tag} · Loose leaf`;
  if (p.unit === "pods") return p.tag;
  return `${p.tag} · ${roastLabel(p.roast)} roast`;
}

export function matches(p: Product, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [p.name, p.tag, p.cat, ...p.notes].join(" ").toLowerCase().includes(q);
}
