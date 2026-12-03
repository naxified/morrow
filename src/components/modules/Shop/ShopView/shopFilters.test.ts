import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { NO_FILTERS, passes, sortProducts } from "./shopFilters";

describe("passes", () => {
  it("lets everything through with no filters", () => {
    expect(PRODUCTS.every((p) => passes(p, NO_FILTERS))).toBe(true);
  });

  it("ignores the skipped group so its counts stay useful", () => {
    const f = { ...NO_FILTERS, roasts: ["no-such-roast"] };
    expect(PRODUCTS.some((p) => passes(p, f))).toBe(false);
    expect(PRODUCTS.every((p) => passes(p, f, "roasts"))).toBe(true);
  });
});

describe("sortProducts", () => {
  it("sorts by price both ways without changing the original list", () => {
    const low = sortProducts(PRODUCTS, "low");
    expect(low[0]!.price).toBeLessThanOrEqual(low.at(-1)!.price);
    expect(sortProducts(PRODUCTS, "high")[0]!.price).toBe(low.at(-1)!.price);
    expect(low).not.toBe(PRODUCTS);
  });

  it("sorts A to Z by name", () => {
    const names = sortProducts(PRODUCTS, "az").map((p) => p.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
