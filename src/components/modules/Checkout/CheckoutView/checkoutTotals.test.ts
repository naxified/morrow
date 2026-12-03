import { describe, expect, it } from "vitest";
import type { CartLine } from "@/types/cart.types";
import { checkoutTotals } from "./checkoutTotals";

const bag = (price: number, qty = 1, sub = 0): CartLine => ({ key: `x|12oz|${sub}|`, id: "x", opt: "", price, qty, sub });

describe("checkoutTotals", () => {
  it("adds $6 shipping under $40", () => {
    expect(checkoutTotals([bag(18)], false)).toEqual({ subtotal: 18, shipping: 6, discount: 0, total: 24 });
  });

  it("takes the welcome code off one-off bags only", () => {
    const t = checkoutTotals([bag(20, 2), bag(15.3, 1, 2)], true);
    expect(t.discount).toBe(6);
    expect(t.shipping).toBe(0);
    expect(t.total).toBe(49.3);
  });
});
