"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cartStore } from "@/components/modules/Store/cartStore";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { money2, subPrice } from "@/lib/money";
import { sizeOf } from "@/lib/sizes";
import type { Product } from "@/types/product.types";

const MAX_QTY = 20;

/** Size, grind, subscription and quantity picked on the product page, with the price they add up to. */
export function usePurchase(p: Product) {
  const ui = useStoreUI();
  const router = useRouter();
  const [sizeId, setSize] = useState("");
  const [grind, setGrind] = useState("Whole bean");
  const [sub, setSub] = useState(false);
  const [freq, setFreq] = useState(2);
  const [qty, setQtyRaw] = useState(1);

  const size = sizeOf(p, sizeId);
  const unitPrice = sub ? subPrice(size.price) : size.price;
  const total = unitPrice * qty;
  const added = ui.added === p.id;
  const isBean = !p.unit;

  return {
    size,
    grind,
    sub,
    freq,
    qty,
    unitPrice,
    total,
    added,
    setSize,
    setGrind,
    setSub,
    setFreq,
    setQty: (n: number) => setQtyRaw(Math.max(1, Math.min(MAX_QTY, n))),
    addLabel: added ? "Added to cart" : `${sub ? "Subscribe" : "Add to cart"} · ${money2(total)}`,
    /** "12 oz · Whole bean · Every 2 weeks" for the sticky bar */
    summary: size.label + (isBean ? ` · ${grind}` : "") + (sub ? ` · Every ${freq} weeks` : ""),
    addToCart: () => ui.add(p.id, { sizeId: size.id, qty, sub: sub ? freq : 0, grind: isBean ? grind : undefined }, document.querySelector(".main-img img")),
    /** Adds the pick without opening the drawer and goes straight to checkout. */
    buyNow: () => {
      cartStore.add(p.id, { sizeId: size.id, qty, sub: sub ? freq : 0, grind: isBean ? grind : undefined });
      router.push("/checkout");
    },
  };
}

export type Purchase = ReturnType<typeof usePurchase>;
