"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { morphTo } from "@/components/shared/Motion/morph";
import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { useCart } from "@/components/modules/Store/useCart";
import { money } from "@/lib/money";
import { subLine } from "@/lib/product";
import type { Product } from "@/types/product.types";

/** Grid card for the shop: studio photo that swaps to the tinted shot on hover. */
export function ShopCard({ p }: { p: Product }) {
  const ui = useStoreUI();
  const router = useRouter();
  const { isWished } = useCart();
  const wished = isWished(p.id);
  const added = ui.added === p.id;
  const href = `/product/${p.id}`;
  const badge = p.badge || (p.isNew ? "New" : "");
  const badgeCls = p.badge === "Best seller" ? "hot" : p.badge ? "" : "ink";

  return (
    <article className="card" aria-label={p.name}>
      <div className="card-media">
        <Link
          href={href}
          aria-label={`${p.name}, view details`}
          onClick={(e) => morphTo(e, href, e.currentTarget.querySelector<HTMLElement>("img.main"), router.push) && e.preventDefault()}
        >
          <img className="main" src={p.images.img} alt={`Morrow ${p.name} ${p.tag.toLowerCase()} bag`} loading="lazy" />
          <img className="alt" src={p.images.tint} alt="" loading="lazy" />
        </Link>
        {badge && <span className={`card-badge ${badgeCls}`}>{badge}</span>}
        <button
          className={wished ? "wish on" : "wish"}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => ui.toggleWish(p.id)}
        >
          <Icon name="heart" />
        </button>
      </div>
      <div className="card-body">
        <div className="card-top">
          <Link className="card-name" href={href}>
            {p.name}
          </Link>
          <span className="card-price">{money(p.price)}</span>
        </div>
        <div className="card-sub">{subLine(p)}</div>
        <div className="rating">
          <Stars rating={p.rating} />
          <span aria-label={`Rated ${p.rating} out of 5, ${p.reviews} reviews`}>
            {p.rating.toFixed(1)} ({p.reviews})
          </span>
        </div>
        <button className={added ? "add done" : "add"} onClick={(e) => ui.add(p.id, undefined, e.currentTarget.closest(".card")?.querySelector(".card-media img.main"))}>
          {added ? "Added to cart" : `Add to cart · ${money(p.price)}`}
        </button>
      </div>
    </article>
  );
}
