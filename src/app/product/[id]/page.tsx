import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/modules/Product/ProductView/ProductView";
import { PRODUCT_BY_ID, PRODUCTS } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = PRODUCT_BY_ID[id];
  if (!p) return {};
  return {
    title: `${p.name} · ${p.tag} · Morrow Coffee Roasters`,
    description: p.desc,
    openGraph: { images: [p.images.tint] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const { id } = await params;
  const p = PRODUCT_BY_ID[id];
  if (!p) notFound();
  // key resets the picked size, grind and gallery when moving between products
  return <ProductView key={p.id} p={p} />;
}
