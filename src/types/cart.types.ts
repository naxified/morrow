export interface CartLine {
  /** product|size|weeks|grind, so the same coffee in two sizes stays two lines */
  key: string;
  id: string;
  /** "12 oz · Whole bean · Every 2 weeks" */
  opt: string;
  price: number;
  qty: number;
  /** Weeks between deliveries, 0 for a one-off purchase */
  sub: number;
}

export type Wishlist = Record<string, 1>;

export interface AddOptions {
  sizeId?: string | null;
  qty?: number;
  /** Weeks between deliveries when bought as a subscription */
  sub?: number;
  grind?: string;
}
