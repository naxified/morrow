import { describe, expect, it } from "vitest";
import { PRODUCT_BY_ID } from "@/data/products";
import { sizeOf, sizes } from "./sizes";

const daybreak = PRODUCT_BY_ID["daybreak"]!;
const pods = PRODUCT_BY_ID["daybreak-pods"]!;
const chai = PRODUCT_BY_ID["chai"]!;

describe("sizes", () => {
  it("sells coffee in 12 oz, 2 lb and 5 lb bags", () => {
    expect(sizes(daybreak).map((s) => s.id)).toEqual(["12oz", "2lb", "5lb"]);
  });

  it("sells pods in boxes of 12, 36 and 72", () => {
    expect(sizes(pods).map((s) => s.id)).toEqual(["12", "36", "72"]);
  });

  it("sells tea in tins", () => {
    expect(sizes(chai).map((s) => s.label)).toEqual(["3 oz", "8 oz"]);
  });
});

describe("sizeOf", () => {
  it("falls back to the smallest size", () => {
    expect(sizeOf(daybreak, "nope").id).toBe("12oz");
    expect(sizeOf(daybreak, null).price).toBe(daybreak.price);
  });
});
