import { describe, expect, it } from "vitest";
import { money, money2, shippingFor, subPrice } from "./money";

describe("money", () => {
  it("drops .00 on whole prices", () => {
    expect(money(18)).toBe("$18");
    expect(money(18.5)).toBe("$18.50");
  });

  it("always shows cents for totals", () => {
    expect(money2(18)).toBe("$18.00");
  });
});

describe("subPrice", () => {
  it("takes 15% off and rounds to cents", () => {
    expect(subPrice(18)).toBe(15.3);
    expect(subPrice(39)).toBe(33.15);
  });
});

describe("shippingFor", () => {
  it("charges $6 under $40", () => {
    expect(shippingFor(36, false)).toBe(6);
  });

  it("is free at $40 and over", () => {
    expect(shippingFor(40, false)).toBe(0);
  });

  it("is free whenever a subscription is in the cart", () => {
    expect(shippingFor(15.3, true)).toBe(0);
  });

  it("is free for an empty cart", () => {
    expect(shippingFor(0, false)).toBe(0);
  });
});
