"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/shared/Icon";
import { cartStore } from "@/components/modules/Store/cartStore";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { useCart } from "@/components/modules/Store/useCart";
import { PRODUCT_BY_ID } from "@/data/products";
import { money, money2 } from "@/lib/money";
import { PayRow } from "./Footer";

const RECS = ["daybreak-pods", "chai", "salted-caramel", "night-shift", "earl-grey", "daybreak"];

function CartTab() {
  const ui = useStoreUI();
  const { cart, count, subtotal, leftForFreeShip, shipPct } = useCart();
  const inCart = new Set(cart.map((l) => l.id));
  const recs = RECS.filter((id) => !inCart.has(id)).slice(0, 2);
  const shipMsg =
    count === 0
      ? "Free US shipping on orders over $40"
      : leftForFreeShip > 0
        ? `You are ${money2(leftForFreeShip)} away from free shipping`
        : "You unlocked free shipping";

  return (
    <>
      <div className="ship" aria-live="polite">
        <span>{shipMsg}</span>
        <div className={`bar ${leftForFreeShip > 0 ? "" : "full"}`}>
          <i style={{ width: `${shipPct}%` }} />
        </div>
      </div>
      <div className="dr-body">
        {count === 0 && (
          <div className="empty">
            <div className="ei">
              <Icon name="bag" />
            </div>
            <b>Your cart is empty</b>
            <p>Start with our best seller, Daybreak.</p>
            <Link className="btn btn-ink" href="/shop" onClick={ui.closeDrawer}>
              Shop coffee
            </Link>
          </div>
        )}
        {cart.map((l) => {
          const p = PRODUCT_BY_ID[l.id];
          if (!p) return null;
          return (
            <div className="line" key={l.key}>
              <div className="th">
                <img src={p.images.img} alt="" />
              </div>
              <div>
                <b>{(l.sub ? "Subscription: " : "") + p.name}</b>
                <div className="opt">{l.opt}</div>
                <div className="qty">
                  <button aria-label="Decrease quantity" onClick={() => cartStore.changeQty(l.key, -1)}>
                    <Icon name="minus" />
                  </button>
                  <span>{l.qty}</span>
                  <button aria-label="Increase quantity" onClick={() => cartStore.changeQty(l.key, 1)}>
                    <Icon name="plus" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="pr">{money2(l.qty * l.price)}</span>
                <button
                  className="rm"
                  onClick={() => {
                    cartStore.remove(l.key);
                    ui.say(`${p.name} removed`);
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
        <div className="recs">
          <h5>{count ? "Goes well with" : "Popular right now"}</h5>
          <div className="recs-row">
            {recs.map((id) => {
              const p = PRODUCT_BY_ID[id];
              return (
                <div className="rec" key={id}>
                  <div className="th">
                    <img src={p.images.img} alt="" />
                  </div>
                  <div>
                    <b>{p.name}</b>
                    <span>{money(p.price)}</span>
                    <button onClick={() => ui.add(id)}>Add to cart</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {count > 0 && (
        <div className="dr-foot">
          <div className="tot">
            <span>Subtotal</span>
            <span>{money2(subtotal)}</span>
          </div>
          <p className="small">Taxes and shipping calculated at checkout.</p>
          <Link className="btn btn-ink btn-block btn-xl" href="/checkout" onClick={ui.closeDrawer}>
            <Icon name="lock" small />
            <span>Checkout · {money2(subtotal)}</span>
          </Link>
          <PayRow />
        </div>
      )}
    </>
  );
}

function WishTab() {
  const ui = useStoreUI();
  const { wishIds } = useCart();
  return (
    <div className="dr-body">
      {wishIds.length === 0 && (
        <div className="empty">
          <div className="ei">
            <Icon name="heart" />
          </div>
          <b>No favorites yet</b>
          <p>Tap the heart on any coffee to save it here.</p>
        </div>
      )}
      {wishIds.map((id) => {
        const p = PRODUCT_BY_ID[id];
        if (!p) return null;
        return (
          <div className="line" key={id}>
            <div className="th">
              <img src={p.images.img} alt="" />
            </div>
            <div>
              <b>{p.name}</b>
              <div className="opt">{p.tag}</div>
              <button className="btn btn-ink btn-sm mt-3" onClick={() => ui.add(id)}>
                Add to cart
              </button>
            </div>
            <div className="flex flex-col">
              <span className="pr">{money(p.price)}</span>
              <button className="rm" onClick={() => ui.toggleWish(id)}>
                Remove
              </button>
            </div>
          </div>
        );
      })}
      {wishIds.length > 0 && (
        <Link className="btn btn-line btn-block mt-6" href="/wishlist" onClick={ui.closeDrawer}>
          See all saved
        </Link>
      )}
    </div>
  );
}

export function CartDrawer() {
  const ui = useStoreUI();
  const { count, wishIds } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = !!ui.drawer;
  const closeDrawerRef = useRef(ui.closeDrawer);
  useEffect(() => {
    closeDrawerRef.current = ui.closeDrawer;
  });

  // Move focus into the drawer when it opens and let Escape close it from anywhere on the page.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawerRef.current();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!ui.drawer) return null;
  const tab = ui.drawer;

  return (
    <>
      <div className="scrim" onClick={ui.closeDrawer} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Cart and wishlist">
        <div className="dr-head">
          <div className="dr-tabs" role="tablist">
            <button role="tab" className={tab === "cart" ? "on" : ""} aria-selected={tab === "cart"} onClick={() => ui.openDrawer("cart")}>
              Cart ({count})
            </button>
            <button role="tab" className={tab === "wish" ? "on" : ""} aria-selected={tab === "wish"} onClick={() => ui.openDrawer("wish")}>
              Wishlist ({wishIds.length})
            </button>
          </div>
          <button className="icon-btn" aria-label="Close" onClick={ui.closeDrawer} ref={closeRef}>
            <Icon name="close" />
          </button>
        </div>
        {tab === "cart" ? <CartTab /> : <WishTab />}
      </aside>
    </>
  );
}
