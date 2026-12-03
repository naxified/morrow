export type OrderStatus = "pending" | "paid" | "roasting" | "shipped" | "delivered" | "cancelled";

export interface OrderLine {
  productName: string;
  sizeLabel: string;
  grind: string;
  everyWeeks: number;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface TimelineStep {
  key: "placed" | "roasting" | "shipped" | "delivered";
  label: string;
  state: "done" | "current" | "upcoming";
}

export interface Order {
  number: string;
  email: string;
  fullName: string;
  shipTo: { address1: string; address2: string | null; city: string; state: string; postalCode: string };
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  discount: number;
  discountCode: string | null;
  total: number;
  /** YYYY-MM-DD */
  roastDate: string;
  arrives: { from: string; to: string } | null;
  timeline: TimelineStep[];
  canCancel: boolean;
  createdAt: string;
}

/** A line of the cart the API keeps, named by product slug and size code. */
export interface SyncLine {
  productSlug: string;
  sizeCode: string;
  quantity: number;
  grind?: string;
  everyWeeks: number;
}

export interface ServerCart {
  id: string;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
}
