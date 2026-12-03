"use client";

import Link from "next/link";
import { ShopCard } from "@/components/modules/Catalog/ShopCard/ShopCard";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { useCart } from "@/components/modules/Store/useCart";
import { Icon } from "@/components/shared/Icon";
import { PRODUCT_BY_ID } from "@/data/products";
import { useHydrated } from "@/hooks/useHydrated";

/** Every saved product as a shop card, with a button to put them all in the cart. */
export function WishlistView() {
  const ui = useStoreUI();
  const { wishIds } = useCart();
  const hydrated = useHydrated();
  const saved = wishIds.map((id) => PRODUCT_BY_ID[id]).filter((p) => p !== undefined);

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (saved.length === 0) {
    return (
      <div className="empty rounded-[20px] bg-tile py-24">
        <div className="ei">
          <Icon name="heart" />
        </div>
        <b>No favorites yet</b>
        <p>Tap the heart on any coffee to save it here.</p>
        <Link className="btn btn-ink" href="/shop">
          Shop coffee
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="small">
          {saved.length} saved {saved.length === 1 ? "item" : "items"}
        </p>
        <button className="btn btn-ink btn-sm" onClick={() => saved.forEach((p) => ui.add(p.id))}>
          Add all to cart
        </button>
      </div>
      <div className="wish-grid">
        {saved.map((p) => (
          <ShopCard key={p.id} p={p} />
        ))}
      </div>
    </>
  );
}
