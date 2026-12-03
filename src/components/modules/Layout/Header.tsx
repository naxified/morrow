"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { useNavPill } from "@/components/shared/Motion/useNavPill";
import { useCart } from "@/components/modules/Store/useCart";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { MegaMenu } from "./MegaMenu";

export function Header() {
  const path = usePathname();
  const [mega, setMega] = useState(false);
  const ui = useStoreUI();
  const { count, wishIds, bump } = useCart();
  const wishCount = wishIds.length;
  const navRef = useRef<HTMLElement>(null);
  useNavPill(navRef, [path, mega]);

  return (
    <header className="hdr" onMouseLeave={() => setMega(false)}>
      <div className="wrap hdr-in">
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => ui.setMenuOpen(true)}>
          <Icon name="menu" />
        </button>
        <Logo />
        <nav className="nav" aria-label="Main" ref={navRef}>
          <span className="nav-pill" aria-hidden="true" />
          <Link href="/" className={path === "/" ? "on" : ""} aria-current={path === "/" ? "page" : undefined}>
            Home
          </Link>
          <button
            className={mega || path.startsWith("/shop") || path.startsWith("/product") ? "on" : ""}
            aria-expanded={mega}
            aria-haspopup="true"
            onClick={() => setMega((m) => !m)}
            onMouseEnter={() => setMega(true)}
          >
            Shop <Icon name="chevDown" className="chev" />
          </button>
          <Link href="/story" className={path === "/story" ? "on" : ""} aria-current={path === "/story" ? "page" : undefined}>
            About
          </Link>
          <Link href="/contact" className={path === "/contact" ? "on" : ""} aria-current={path === "/contact" ? "page" : undefined} onClick={() => setMega(false)}>
            Contact
          </Link>
        </nav>
        <div className="tools">
          <button
            className="icon-btn"
            aria-label="Search"
            onClick={() => {
              setMega(false);
              ui.setSearchOpen(true);
            }}
          >
            <Icon name="search" />
          </button>
          <Link className="icon-btn hide-sm" aria-label="Your orders" href="/orders">
            <Icon name="user" />
          </Link>
          <button className="icon-btn hide-sm" aria-label={`Wishlist, ${wishCount} saved`} onClick={() => ui.openDrawer("wish")}>
            <Icon name="heart" />
            {wishCount > 0 && <span className="badge-n ink">{wishCount}</span>}
          </button>
          <button className="icon-btn" data-cart-target aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => ui.openDrawer("cart")}>
            <Icon name="bag" />
            {count > 0 && (
              <span className="badge-n pop" key={bump}>
                {count}
              </span>
            )}
          </button>
          <Link className="btn btn-ink hdr-cta" href="/shop">
            Shop coffee
          </Link>
        </div>
      </div>
      {mega && <MegaMenu onPick={() => setMega(false)} />}
    </header>
  );
}
