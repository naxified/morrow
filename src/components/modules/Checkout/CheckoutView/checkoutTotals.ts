import { shippingFor, SUB_DISCOUNT } from "@/lib/money";
import type { CartLine } from "@/types/cart.types";

const cents = (n: number) => Math.round(n * 100) / 100;

/**
 * The totals shown before the order is placed. The API prices the order again,
 * so these only have to match it, not be trusted by it.
 */
export function checkoutTotals(cart: CartLine[], codeApplied: boolean) {
  const subtotal = cents(cart.reduce((a, l) => a + l.qty * l.price, 0));
  const hasSub = cart.some((l) => l.sub > 0);
  const oneOff = cart.filter((l) => !l.sub).reduce((a, l) => a + l.qty * l.price, 0);
  const shipping = shippingFor(subtotal, hasSub);
  // The welcome code takes 15% off one-off bags only; subscriptions already save 15%
  const discount = codeApplied ? cents(oneOff * SUB_DISCOUNT) : 0;
  return { subtotal, shipping, discount, total: cents(subtotal + shipping - discount) };
}
