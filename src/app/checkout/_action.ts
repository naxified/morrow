"use server";

import { attempt } from "@/lib/action";
import { cartService } from "@/services/cart.services";
import { newsletterService } from "@/services/newsletter.services";
import { orderService } from "@/services/order.services";
import type { ActionResult } from "@/types/api.types";
import type { DiscountCheck } from "@/types/newsletter.types";
import type { Order, SyncLine } from "@/types/order.types";
import { checkoutSchema, type CheckoutInput } from "@/zod/checkout.validation";

/**
 * Places an order from the browser cart: starts a cart on the API, copies the lines in,
 * then checks out. Prices come from the API, never from the browser.
 */
export async function placeOrder(lines: SyncLine[], form: CheckoutInput): Promise<ActionResult<Order>> {
  const parsed = checkoutSchema.safeParse(form);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  if (lines.length === 0) return { success: false, message: "Your cart is empty." };

  return attempt(async () => {
    const cart = await cartService.create();
    await cartService.sync(cart.id, lines);
    // Empty optional fields are left out so the API does not read them as a blank code or line
    const { address2, discountCode, ...rest } = parsed.data;
    return orderService.place(cart.id, { ...rest, ...(address2 && { address2 }), ...(discountCode && { discountCode }) });
  }, "Order placed");
}

/** Checks a welcome code before the order is placed. */
export async function checkDiscount(code: string): Promise<ActionResult<DiscountCheck>> {
  const clean = code.trim().toUpperCase();
  if (!/^[A-Z0-9-]{4,20}$/.test(clean)) return { success: false, message: "That code does not look right." };
  return attempt(() => newsletterService.checkCode(clean), "Code checked");
}
