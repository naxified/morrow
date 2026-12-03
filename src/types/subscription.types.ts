export type SubscriptionStatus = "active" | "paused" | "cancelled";

export interface Subscription {
  id: string;
  email: string;
  product: { slug: string; name: string; imageUrl: string };
  sizeLabel: string;
  grind: string;
  bags: number;
  everyWeeks: number;
  status: SubscriptionStatus;
  pricePerDelivery: number;
  fullPrice: number;
  /** YYYY-MM-DD, null unless active */
  nextDelivery: string | null;
  upcoming: string[];
}

export type SubscriptionAction = "skip" | "pause" | "resume" | "cancel";
