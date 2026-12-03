import { describe, expect, it } from "vitest";
import type { CartLine } from "@/types/cart.types";
import { toSyncLines } from "./cartLines";

const line = (key: string, qty = 1): CartLine => ({ key, id: key.split("|")[0] ?? "", opt: "", price: 18, qty, sub: Number(key.split("|")[2]) });

describe("toSyncLines", () => {
  it("reads product, size, rhythm and grind from the key", () => {
    expect(toSyncLines([line("daybreak|2lb|0|Drip", 2)])).toEqual([{ productSlug: "daybreak", sizeCode: "2lb", quantity: 2, everyWeeks: 0, grind: "Drip" }]);
  });

  it("leaves grind out for pods and tea", () => {
    expect(toSyncLines([line("daybreak-pods|36|3|")])).toEqual([{ productSlug: "daybreak-pods", sizeCode: "36", quantity: 1, everyWeeks: 3 }]);
  });

  it("drops a grind the API does not know", () => {
    expect(toSyncLines([line("daybreak|12oz|0|Turkish")])[0]).not.toHaveProperty("grind");
  });
});
