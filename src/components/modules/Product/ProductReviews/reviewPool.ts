import { MEDIA } from "@/data/media";
import { REVIEWS_COFFEE, REVIEWS_TEA, type PoolReview } from "@/data/productContent";
import type { Product } from "@/types/product.types";

export type ReviewTab = "all" | "photos" | "subs";
export type ReviewSort = "recent" | "helpful" | "high" | "low";

export interface ShownReview extends PoolReview {
  i: number;
  title: string;
  text: string;
  photo: string | null;
  when: string;
  tag: string;
}

/** Share of reviews at 5, 4, 3, 2 and 1 stars, shaped by the product's average. */
export function starSpread(rating: number): number[] {
  const d5 = Math.max(40, Math.min(94, Math.round((rating - 3.95) * 92)));
  const r = 100 - d5;
  const d4 = Math.round(r * 0.68);
  const d3 = Math.round(r * 0.18);
  const d2 = Math.round(r * 0.08);
  return [d5, d4, d3, d2, Math.max(0, 100 - d5 - d4 - d3 - d2)];
}

export function ago(d: number): string {
  if (d < 7) return d === 1 ? "1 day ago" : `${d} days ago`;
  if (d < 30) {
    const w = Math.round(d / 7);
    return w === 1 ? "1 week ago" : `${w} weeks ago`;
  }
  const m = Math.round(d / 30);
  return m === 1 ? "1 month ago" : `${m} months ago`;
}

/** Sample reviews for a product with its name and notes filled in. */
export function reviewsFor(p: Product): ShownReview[] {
  const fill = (t: string) =>
    t
      .replace(/{n}/g, p.name)
      .replace(/{note}/g, p.notes[0].toLowerCase())
      .replace(/{note2}/g, p.notes[1].toLowerCase());
  const bought = p.unit === "pods" ? "Bought a box" : p.unit === "tea" ? "Bought a tin" : "Bought a bag";
  return (p.unit === "tea" ? REVIEWS_TEA : REVIEWS_COFFEE).map((r, i) => ({
    ...r,
    i,
    title: fill(r.t),
    text: fill(r.x),
    photo: r.ph ? (r.ph === "own" ? p.images.tint : MEDIA[r.ph]) : null,
    when: ago(r.d),
    tag: r.sub ? "Subscriber" : bought,
  }));
}

export function filterReviews(list: ShownReview[], star: number, tab: ReviewTab, sort: ReviewSort, votes: Set<number>): ShownReview[] {
  const helpful = (r: ShownReview) => r.h + (votes.has(r.i) ? 1 : 0);
  const by: Record<ReviewSort, (a: ShownReview, b: ShownReview) => number> = {
    recent: (a, b) => a.d - b.d,
    helpful: (a, b) => helpful(b) - helpful(a),
    high: (a, b) => b.r - a.r || a.d - b.d,
    low: (a, b) => a.r - b.r || a.d - b.d,
  };
  return list.filter((r) => (!star || r.r === star) && (tab === "all" || (tab === "photos" ? !!r.ph : !!r.sub))).sort(by[sort]);
}
