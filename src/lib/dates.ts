/** "Tue, Dec 8" from a YYYY-MM-DD date, read as a calendar day so time zones cannot shift it. */
export function shortDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}

/** "Mon, Dec 14 to Wed, Dec 16" for a delivery window. */
export function dayRange(from: string, to: string): string {
  return from === to ? shortDay(from) : `${shortDay(from)} to ${shortDay(to)}`;
}
