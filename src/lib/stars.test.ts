import { describe, expect, it } from "vitest";
import { stars } from "./stars";

describe("stars", () => {
  it("rounds to the nearest half star", () => {
    expect(stars(4.7)).toEqual(["on", "on", "on", "on", "half"]);
    expect(stars(4.8)).toEqual(["on", "on", "on", "on", "on"]);
  });

  it("shows no stars for an unrated product", () => {
    expect(stars(0)).toEqual(["", "", "", "", ""]);
  });
});
