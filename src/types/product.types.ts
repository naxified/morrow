export type ProductCategory = "blends" | "single" | "flavored" | "pods" | "tea";

export type Collection = "all" | "blends" | "single" | "flavored" | "pods" | "tea" | "fairtrade" | "south-america" | "africa";

export type ProductUnit = "pods" | "tea";

export interface ProductImages {
  /** Bag on the studio grey tile */
  img: string;
  /** Bag on a background tinted with its own colour */
  tint: string;
  /** Back of the bag with the brew guide */
  back: string;
  /** Bag lying flat */
  flat: string;
  /** Bag cut out, no background */
  cut: string;
  /** Larger cut-out used in the hero moments */
  cutx: string;
  /** Cut-out of the back of the bag, when there is one */
  cutb: string;
}

export interface Product {
  id: string;
  name: string;
  tag: string;
  cat: ProductCategory;
  col: Collection[];
  price: number;
  /** 0 for tea, 1 (light) to 5 (dark) for coffee */
  roast: number;
  /** Packaging colour */
  bg: string;
  notes: string[];
  badge: string;
  rating: number;
  reviews: number;
  origin: string;
  process: string;
  desc: string;
  isNew?: boolean;
  unit?: ProductUnit;
  images: ProductImages;
}

export interface ProductSize {
  id: string;
  label: string;
  price: number;
}
