import type { CartLine } from "@/types/cart.types";
import type { SyncLine } from "@/types/order.types";

const GRINDS = ["Whole bean", "Drip", "Espresso", "French press", "Pour-over"];

/**
 * Turns browser cart lines into the lines the API syncs.
 * Each key is product|size|weeks|grind, so nothing has to be looked up again.
 */
export function toSyncLines(cart: CartLine[]): SyncLine[] {
  return cart.map((l) => {
    const [productSlug, sizeCode, weeks, grind] = l.key.split("|");
    return {
      productSlug: productSlug ?? l.id,
      sizeCode: sizeCode ?? "",
      quantity: l.qty,
      everyWeeks: Number(weeks) || 0,
      ...(grind && GRINDS.includes(grind) ? { grind } : {}),
    };
  });
}
