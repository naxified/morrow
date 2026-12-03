export type StarFill = "on" | "half" | "";

/** Five star fills for a rating, rounded to the nearest half star. */
export function stars(rating: number): StarFill[] {
  const f = Math.round(rating * 2) / 2;
  return [1, 2, 3, 4, 5].map((i) => (f >= i ? "on" : f >= i - 0.5 ? "half" : ""));
}
