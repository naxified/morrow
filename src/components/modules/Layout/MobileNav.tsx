"use client";

import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { COLLECTION_LABEL } from "@/data/collections";
import { MEGA_COFFEE, MEGA_MORE, shopHref } from "./MegaMenu";

export function MobileNav() {
  const ui = useStoreUI();
  if (!ui.menuOpen) return null;
  const close = () => ui.setMenuOpen(false);

  const big = (href: string, label: string) => (
    <Link className="big" href={href} onClick={close}>
      {label} <Icon name="arrowRight" />
    </Link>
  );

  return (
    <>
      <div className="scrim" onClick={close} />
      <nav className="mnav" aria-label="Mobile menu">
        <div className="mb-2 flex items-center justify-between">
          <Logo asLink={false} />
          <button className="icon-btn" aria-label="Close menu" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {big("/", "Home")}
        {big("/shop", "Shop all")}
        <div className="sub">
          {[...MEGA_COFFEE, ...MEGA_MORE].map((c) => (
            <Link key={c} href={shopHref(c)} onClick={close}>
              {COLLECTION_LABEL[c]}
            </Link>
          ))}
        </div>
        {big("/story", "About")}
        {big("/orders", "Track your order")}
        {big("/subscriptions", "Manage subscription")}
        {big("/wishlist", "Wishlist")}
        {big("/story#contact", "Contact")}
        <p className="small mt-auto">Free US shipping on orders over $40</p>
      </nav>
    </>
  );
}
