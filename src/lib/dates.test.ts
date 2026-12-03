import { describe, expect, it } from "vitest";
import { dayRange, shortDay } from "./dates";

describe("shortDay", () => {
  it("formats a calendar day without shifting it by time zone", () => {
    expect(shortDay("2026-12-08")).toBe("Tue, Dec 8");
  });
});

describe("dayRange", () => {
  it("joins two days", () => {
    expect(dayRange("2026-12-14", "2026-12-16")).toBe("Mon, Dec 14 to Wed, Dec 16");
  });

  it("shows one day when both ends match", () => {
    expect(dayRange("2026-12-14", "2026-12-14")).toBe("Mon, Dec 14");
  });
});
