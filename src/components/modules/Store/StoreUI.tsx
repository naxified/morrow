"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { AddOptions } from "@/types/cart.types";
import { PRODUCT_BY_ID } from "@/data/products";
import { flyToCart } from "@/components/shared/Motion/flyToCart";
import { cartStore } from "./cartStore";

export type DrawerTab = "cart" | "wish";

interface StoreUI {
  drawer: DrawerTab | null;
  openDrawer: (tab: DrawerTab) => void;
  closeDrawer: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toast: { text: string; key: number } | null;
  say: (text: string) => void;
  /** Product id that was just added, so its button can say "Added" */
  added: string;
  /** Adds to the cart. Pass the product image the visitor clicked from and it flies into the cart first. */
  add: (id: string, opts?: AddOptions, from?: Element | null) => void;
  toggleWish: (id: string) => void;
}

const Ctx = createContext<StoreUI | null>(null);

export function StoreUIProvider({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState<DrawerTab | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<StoreUI["toast"]>(null);
  const [added, setAdded] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const addedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((text: string) => {
    clearTimeout(toastTimer.current);
    setToast((t) => ({ text, key: (t?.key ?? 0) + 1 }));
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback((id: string, opts?: AddOptions, from?: Element | null) => {
    cartStore.add(id, opts);
    clearTimeout(addedTimer.current);
    setAdded(id);
    addedTimer.current = setTimeout(() => setAdded(""), 1600);
    // When a bag flies to the cart, open the drawer as it lands so the drawer does not cover its flight.
    const flight = flyToCart(from);
    if (flight) setTimeout(() => setDrawer("cart"), flight + 120);
    else setDrawer("cart");
  }, []);

  const toggleWish = useCallback(
    (id: string) => {
      const saved = cartStore.toggleWish(id);
      say(saved ? `${PRODUCT_BY_ID[id]?.name} saved to your wishlist` : "Removed from your wishlist");
    },
    [say],
  );

  const value = useMemo<StoreUI>(
    () => ({
      drawer,
      openDrawer: setDrawer,
      closeDrawer: () => setDrawer(null),
      searchOpen,
      setSearchOpen,
      menuOpen,
      setMenuOpen,
      toast,
      say,
      added,
      add,
      toggleWish,
    }),
    [drawer, searchOpen, menuOpen, toast, say, added, add, toggleWish],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStoreUI(): StoreUI {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStoreUI must be used inside StoreUIProvider");
  return v;
}
