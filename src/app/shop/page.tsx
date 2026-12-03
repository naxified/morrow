import type { Metadata } from "next";
import { ShopHelp } from "@/components/modules/Shop/ShopView/ShopHelp";
import { ShopView } from "@/components/modules/Shop/ShopView/ShopView";
import { COLLECTION_INFO, isCollection } from "@/data/collections";

export async function generateMetadata({ searchParams }: PageProps<"/shop">): Promise<Metadata> {
  const { c } = await searchParams;
  const coll = isCollection(c) ? c : "all";
  return { title: `${COLLECTION_INFO[coll].title} · Morrow Coffee Roasters`, description: COLLECTION_INFO[coll].lead };
}

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const { c } = await searchParams;
  const coll = isCollection(c) ? c : "all";
  return (
    <>
      <ShopView key={coll} initial={coll} />
      <ShopHelp />
    </>
  );
}
