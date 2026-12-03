/** Mix a packaging colour with white. k = 0 keeps the colour, k = 1 gives white. */
export function tint(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16);
  const rgb = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * k));
  return `rgb(${rgb.join(",")})`;
}
