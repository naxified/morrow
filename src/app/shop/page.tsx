import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopHelp } from "@/components/modules/Shop/ShopView/ShopHelp";
import { ShopView } from "@/components/modules/Shop/ShopView/ShopView";
import { COLLECTION_INFO, isCollection } from "@/data/collections";

export const metadata: Metadata = {
  title: "Shop coffee, pods and tea · Morrow Coffee Roasters",
  description: COLLECTION_INFO.all.lead,
};

/** Reads ?c= so links like /shop?c=pods open on that collection. */
async function ShopFromLink({ searchParams }: { searchParams: PageProps<"/shop">["searchParams"] }) {
  const { c } = await searchParams;
  const coll = isCollection(c) ? c : "all";
  return <ShopView key={coll} initial={coll} />;
}

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <>
      {/* The full catalog renders right away; the linked collection swaps in once the URL is read. */}
      <Suspense fallback={<ShopView initial="all" />}>
        <ShopFromLink searchParams={searchParams} />
      </Suspense>
      <ShopHelp />
    </>
  );
}
