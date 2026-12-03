"use client";

import { useSyncExternalStore } from "react";
import { FREE_SHIP } from "@/lib/money";
import { cartStore } from "./cartStore";

export function useCart() {
  const s = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const count = s.cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = s.cart.reduce((a, l) => a + l.qty * l.price, 0);
  const wishIds = Object.keys(s.wish);
  return {
    ...s,
    count,
    subtotal,
    leftForFreeShip: Math.max(0, FREE_SHIP - subtotal),
    shipPct: Math.min(100, Math.round((subtotal / FREE_SHIP) * 100)),
    wishIds,
    isWished: (id: string) => !!s.wish[id],
  };
}
