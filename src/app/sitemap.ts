import type { MetadataRoute } from "next";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/story", "/contact", "/orders", "/subscriptions"].map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" as const }));
  const collections = COLLECTIONS.filter((c) => c.id !== "all").map((c) => ({ url: `${SITE_URL}/shop?c=${c.id}`, changeFrequency: "weekly" as const }));
  const products = PRODUCTS.map((p) => ({ url: `${SITE_URL}/product/${p.id}`, changeFrequency: "monthly" as const }));
  return [...pages, ...collections, ...products];
}
