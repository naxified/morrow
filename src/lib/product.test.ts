import { describe, expect, it } from "vitest";
import { PRODUCT_BY_ID } from "@/data/products";
import { matches, roastLabel, subLine } from "./product";

const daybreak = PRODUCT_BY_ID["daybreak"]!;

describe("roastLabel", () => {
  it("names roast levels 1 to 5", () => {
    expect(roastLabel(1)).toBe("Light");
    expect(roastLabel(5)).toBe("Dark");
    expect(roastLabel(0)).toBe("");
  });
});

describe("subLine", () => {
  it("shows tag and roast for coffee", () => {
    expect(subLine(daybreak)).toBe("House Blend · Medium roast");
  });

  it("calls tea loose leaf", () => {
    expect(subLine(PRODUCT_BY_ID["chai"]!)).toMatch(/Loose leaf$/);
  });
});

describe("matches", () => {
  it("finds products by tasting note, ignoring case", () => {
    expect(matches(daybreak, "TOFFEE")).toBe(true);
    expect(matches(daybreak, "blueberry")).toBe(false);
  });

  it("matches everything for an empty search", () => {
    expect(matches(daybreak, "  ")).toBe(true);
  });
});
