import type { Product, ProductSize } from "@/types/product.types";

/** The sizes a product is sold in. Coffee comes in bags, pods in boxes and tea in tins. */
export function sizes(p: Product): ProductSize[] {
  if (p.unit === "pods") {
    return [
      { id: "12", label: "12 pods", price: p.price },
      { id: "36", label: "36 pods", price: Math.round(p.price * 2.6) },
      { id: "72", label: "72 pods", price: Math.round(p.price * 4.8) },
    ];
  }
  if (p.unit === "tea") {
    return [
      { id: "3oz", label: "3 oz", price: p.price },
      { id: "8oz", label: "8 oz", price: Math.round(p.price * 2.2) },
    ];
  }
  return [
    { id: "12oz", label: "12 oz", price: p.price },
    { id: "2lb", label: "2 lb", price: Math.round(p.price * 2.35) },
    { id: "5lb", label: "5 lb", price: Math.round(p.price * 5.2) },
  ];
}

/** Find a size by id, falling back to the smallest one. */
export function sizeOf(p: Product, id?: string | null): ProductSize {
  const all = sizes(p);
  return all.find((s) => s.id === id) ?? all[0];
}
