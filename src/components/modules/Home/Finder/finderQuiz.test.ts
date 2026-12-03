import { describe, expect, it } from "vitest";
import { PRODUCT_BY_ID } from "@/data/products";
import { matchScore, pickCoffee, whyLine, type Answers } from "./finderQuiz";

describe("pickCoffee", () => {
  it("suggests pods for pod brewers", () => {
    expect(pickCoffee({ brew: "pods", milk: "black", str: "medium" })).toBe("daybreak-pods");
    expect(pickCoffee({ brew: "pods", milk: "black", str: "bold" })).toBe("night-shift-pods");
  });

  it("suggests a flavored coffee for a sweet tooth", () => {
    expect(pickCoffee({ brew: "drip", milk: "sweet", str: "light" })).toBe("vanilla");
  });

  it("always suggests a product we sell", () => {
    for (const brew of ["drip", "espresso", "press", "pods"] as const)
      for (const milk of ["black", "milk", "sweet"] as const)
        for (const str of ["light", "medium", "bold"] as const) expect(PRODUCT_BY_ID[pickCoffee({ brew, milk, str })]).toBeDefined();
  });
});

describe("whyLine and matchScore", () => {
  const a: Answers = { brew: "espresso", milk: "milk", str: "bold" };

  it("explains the match in one sentence", () => {
    expect(whyLine(a)).toBe("Made for espresso, bold and great with milk.");
  });

  it("scores between 91 and 98", () => {
    expect(matchScore(a)).toBeGreaterThanOrEqual(91);
    expect(matchScore(a)).toBeLessThanOrEqual(98);
  });
});
