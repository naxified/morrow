const TUESDAY = 2;

/** "This week's roast: Tuesday, Dec 1" for the most recent Tuesday. */
export function roastDate(now: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - ((d.getDay() - TUESDAY + 7) % 7));
  return "This week's roast: " + d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}

/** Time until the next Tuesday 7 a.m. roast, like "4d 13h". */
export function nextRoast(now: number): string {
  const d = new Date(now);
  const t = new Date(now);
  t.setHours(7, 0, 0, 0);
  let add = (TUESDAY - t.getDay() + 7) % 7;
  if (add === 0 && t <= d) add = 7;
  t.setDate(t.getDate() + add);
  const m = Math.max(0, Math.floor((t.getTime() - d.getTime()) / 60000));
  return `${Math.floor(m / 1440)}d ${Math.floor((m % 1440) / 60)}h`;
}
