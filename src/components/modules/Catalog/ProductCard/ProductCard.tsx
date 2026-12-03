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
import { tint } from "@/lib/tint";
import type { Product } from "@/types/product.types";

/** A bag on its own colour field, with notes on hover, wishlist heart and add to cart. */
export function ProductCard({ p }: { p: Product }) {
  const ui = useStoreUI();
  const router = useRouter();
  const { isWished } = useCart();
  const wished = isWished(p.id);
  const added = ui.added === p.id;
  const href = `/product/${p.id}`;
  const badge = p.badge || (p.isNew ? "New" : "");

  return (
    <article className="jc" aria-label={p.name}>
      <Link
        className="jc-media"
        href={href}
        aria-label={`${p.name}, view details`}
        style={{ backgroundColor: tint(p.bg, 0.8) }}
        onClick={(e) => morphTo(e, href, e.currentTarget.querySelector<HTMLElement>(".jc-bag"), router.push) && e.preventDefault()}
      >
        <span className="jc-floor" aria-hidden="true" />
        <img className="jc-bag" src={p.images.cut} alt={`Morrow ${p.name} ${p.tag.toLowerCase()} bag`} loading="lazy" />
        <span className="jc-notes">{p.notes.join(" · ")}</span>
      </Link>
      {badge && <span className="jc-badge">{badge}</span>}
      <button
        className={wished ? "wish on" : "wish"}
        aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
        aria-pressed={wished}
        onClick={() => ui.toggleWish(p.id)}
      >
        <Icon name="heart" />
      </button>
      <div className="jc-body">
        <div className="jc-top">
          <Link className="jc-name" href={href}>
            {p.name}
          </Link>
          <span className="jc-price">{money(p.price)}</span>
        </div>
        <div className="jc-sub">
          <i className="jc-dot" style={{ backgroundColor: p.bg }} />
          <span>{subLine(p)}</span>
        </div>
        <div className="rating">
          <Stars rating={p.rating} />
          <span aria-label={`Rated ${p.rating} out of 5, ${p.reviews} reviews`}>
            {p.rating.toFixed(1)} ({p.reviews})
          </span>
        </div>
        <button className={added ? "jc-add done" : "jc-add"} onClick={(e) => ui.add(p.id, undefined, e.currentTarget.closest(".jc")?.querySelector(".jc-bag"))}>
          {added ? "Added to cart" : `Add to cart · ${money(p.price)}`}
        </button>
      </div>
    </article>
  );
}
