import { PRODUCT_BY_ID } from "@/data/products";
import { subPrice } from "@/lib/money";
import { sizeOf } from "@/lib/sizes";
import { load, save } from "@/lib/storage";
import type { AddOptions, CartLine, Wishlist } from "@/types/cart.types";

export interface CartState {
  cart: CartLine[];
  wish: Wishlist;
  /** Increases on every cart change so the header badge can pop */
  bump: number;
}

const EMPTY: CartState = { cart: [], wish: {}, bump: 0 };

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function emit(next: CartState) {
  state = next;
  listeners.forEach((l) => l());
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  state = { cart: load<CartLine[]>("cart") ?? [], wish: load<Wishlist>("wish") ?? {}, bump: 0 };
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): CartState {
    ensureLoaded();
    return state;
  },
  getServerSnapshot(): CartState {
    return EMPTY;
  },

  setCart(cart: CartLine[]) {
    save("cart", cart);
    emit({ ...state, cart, bump: state.bump + 1 });
  },

  add(id: string, { sizeId, qty = 1, sub = 0, grind }: AddOptions = {}) {
    const p = PRODUCT_BY_ID[id];
    if (!p) return;
    const s = sizeOf(p, sizeId);
    const price = sub ? subPrice(s.price) : s.price;
    const opt = s.label + (p.unit ? "" : ` · ${grind || "Whole bean"}`) + (sub ? ` · Every ${sub} weeks` : "");
    const key = `${id}|${s.id}|${sub}|${grind ?? ""}`;
    const found = state.cart.some((l) => l.key === key);
    const cart = found ? state.cart.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l)) : [...state.cart, { key, id, opt, price, qty, sub }];
    cartStore.setCart(cart);
  },

  changeQty(key: string, delta: number) {
    cartStore.setCart(state.cart.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  },

  remove(key: string) {
    cartStore.setCart(state.cart.filter((l) => l.key !== key));
  },

  /** Returns true when the product is now saved */
  toggleWish(id: string): boolean {
    const wish = { ...state.wish };
    const saved = !wish[id];
    if (saved) wish[id] = 1;
    else delete wish[id];
    save("wish", wish);
    emit({ ...state, wish });
    return saved;
  },
};
