/** Orders at or above this subtotal ship free inside the US. */
export const FREE_SHIP = 40;

/** Subscribers save this share of the bag price. */
export const SUB_DISCOUNT = 0.15;

const round = (n: number) => Math.round(n * 100) / 100;

/** Price without trailing zeros: 18 -> "$18", 18.5 -> "$18.50". */
export function money(n: number): string {
  return "$" + round(n).toFixed(2).replace(/\.00$/, "");
}

/** Price that always shows cents, used for totals: 18 -> "$18.00". */
export function money2(n: number): string {
  return "$" + round(n).toFixed(2);
}

/** Price after the subscription discount, rounded to cents. */
export function subPrice(n: number): number {
  return round(n * (1 - SUB_DISCOUNT));
}

/** Flat US shipping on one-off orders under the free shipping line. */
export const FLAT_SHIPPING = 6;

/** Shipping for a cart, matching the API: free over $40 or whenever a subscription is in the cart. */
export function shippingFor(subtotal: number, hasSubscription: boolean): number {
  return subtotal === 0 || hasSubscription || subtotal >= FREE_SHIP ? 0 : FLAT_SHIPPING;
}
