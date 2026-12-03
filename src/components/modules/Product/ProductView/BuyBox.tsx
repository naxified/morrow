"use client";

import { Icon } from "@/components/shared/Icon";
import { Stars } from "@/components/shared/Stars";
import { PayRow } from "@/components/modules/Layout/Footer";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { useCart } from "@/components/modules/Store/useCart";
import { FREE_SHIP, money, money2, subPrice } from "@/lib/money";
import { sizes as sizesOf } from "@/lib/sizes";
import type { Product } from "@/types/product.types";
import { DetailsAccordion } from "./DetailsAccordion";
import { perUnit, sizeNote, specs } from "./productHelpers";
import type { Purchase } from "./usePurchase";

const GRINDS = ["Whole bean", "Drip", "Espresso", "French press", "Pour-over"];
const FREQS = [2, 3, 4, 6];

interface Props {
  p: Product;
  buy: Purchase;
  buyRef: (el: HTMLDivElement | null) => void;
  onReviews: () => void;
}

/** Everything right of the gallery: price, options, add to cart and the details accordion. */
export function BuyBox({ p, buy, buyRef, onReviews }: Props) {
  const ui = useStoreUI();
  const { isWished } = useCart();
  const wished = isWished(p.id);
  const all = sizesOf(p);
  const { size, sub, freq, grind, qty, unitPrice, total, added } = buy;
  const badge = p.badge || (p.isNew ? "New" : "");
  const freeLeft = FREE_SHIP - total;

  return (
    <div className="info">
      <p className="eyebrow">
        {p.tag}
        {badge && <span className="pill-b">{badge}</span>}
      </p>
      <h1 className="h1">{p.name}</h1>
      <div className="rating">
        <Stars rating={p.rating} />
        <span>{p.rating.toFixed(1)}</span>
        <a
          href="#reviews"
          onClick={(e) => {
            e.preventDefault();
            onReviews();
          }}
        >
          {p.reviews} reviews
        </a>
      </div>
      <div className="price-row">
        <span className="now" key={`${size.id}${sub}${qty}`}>
          {money2(total)}
        </span>
        {sub && (
          <>
            <s>{money2(size.price * qty)}</s>
            <span className="off">Save 15%</span>
          </>
        )}
        <span className="unit">{perUnit(p, size, unitPrice)}</span>
      </div>
      <p className="desc">{p.desc}</p>
      <div className="taste" aria-label="Tasting notes">
        {p.notes.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <div className="specs">
        {specs(p).map(([k, v]) => (
          <div key={k}>
            <span>{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>

      <div className="opt-label">
        Size <span>{sizeNote(p)}</span>
      </div>
      <div className="sizes" role="radiogroup" aria-label="Size" style={{ gridTemplateColumns: `repeat(${all.length}, 1fr)` }}>
        {all.map((z) => (
          <button key={z.id} role="radio" className={z.id === size.id ? "size on" : "size"} aria-checked={z.id === size.id} onClick={() => buy.setSize(z.id)}>
            <b>{z.label}</b>
            <span>{money(z.price)}</span>
          </button>
        ))}
      </div>

      {!p.unit && (
        <>
          <div className="opt-label">
            Grind <span>{grind === "Whole bean" ? "Freshest option" : "Ground on roast day"}</span>
          </div>
          <div className="freq-row mt-0" role="radiogroup" aria-label="Grind">
            {GRINDS.map((g) => (
              <button key={g} role="radio" className={g === grind ? "chip on" : "chip"} aria-checked={g === grind} onClick={() => buy.setGrind(g)}>
                {g}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="opt-label">Purchase option</div>
      <div className="buy-opts" role="radiogroup" aria-label="Purchase option">
        <button role="radio" className={sub ? "bo" : "bo on"} aria-checked={!sub} onClick={() => buy.setSub(false)}>
          <span className="rd" />
          <span>
            <b>One-time purchase</b>
            <span className="s">Ships within 48 hours of roasting</span>
          </span>
          <span className="p">{money2(size.price)}</span>
        </button>
        <div className={sub ? "bo-wrap on" : "bo-wrap"}>
          <button role="radio" className={sub ? "bo on" : "bo"} aria-checked={sub} onClick={() => buy.setSub(true)}>
            <span className="rd" />
            <span>
              <b>Subscribe and save 15%</b>
              <span className="s">Free shipping. Skip or cancel anytime.</span>
            </span>
            <span className="p">
              {money2(subPrice(size.price))}
              <s>{money2(size.price)}</s>
            </span>
          </button>
          {sub && (
            <div className="freq-in">
              <span>Deliver every</span>
              <div className="freq-row mt-0">
                {FREQS.map((n) => (
                  <button key={n} className={n === freq ? "chip on" : "chip"} aria-pressed={n === freq} onClick={() => buy.setFreq(n)}>
                    {n} weeks
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="buy-row" ref={buyRef}>
        <div className="qty-lg">
          <button aria-label="Decrease quantity" onClick={() => buy.setQty(qty - 1)}>
            <Icon name="minus" small />
          </button>
          <span aria-live="polite">{qty}</span>
          <button aria-label="Increase quantity" onClick={() => buy.setQty(qty + 1)}>
            <Icon name="plus" small />
          </button>
        </div>
        <button className={added ? "btn btn-ink btn-xl done" : "btn btn-ink btn-xl"} onClick={buy.addToCart}>
          {buy.addLabel}
        </button>
      </div>
      <button
        className="btn btn-line btn-xl btn-block mt-2.5"
        onClick={() => {
          buy.addToCart();
          ui.say("Checkout is turned off in this design concept");
        }}
      >
        Buy it now
      </button>
      <button className={wished ? "wish-line on" : "wish-line"} aria-pressed={wished} onClick={() => ui.toggleWish(p.id)}>
        <Icon name="heart" small />
        {wished ? "Saved to your wishlist" : "Save to wishlist"}
      </button>

      <div className="conf">
        <div>
          <Icon name="truck" />
          <p>
            <b>
              {sub ? "Free shipping on every subscription" : freeLeft > 0 ? `Free shipping over $40. Add ${money2(freeLeft)} more` : "This order ships free"}
            </b>
            <span>Arrives in 2 to 4 business days across the US.</span>
          </p>
        </div>
        <div>
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.6 1.2 2.6 2.5 3 0-3-1-5 0-8z" />
          </svg>
          <p>
            <b>Roasted on Tuesday, shipped by Thursday</b>
            <span>The roast date is printed on every bag.</span>
          </p>
        </div>
        <div>
          <Icon name="shield" />
          <p>
            <b>Taste guarantee</b>
            <span>Not your cup? We send another or refund you. No forms.</span>
          </p>
        </div>
        <div className="pay-row">
          <span className="inline-flex items-center gap-2">
            <Icon name="lock" small />
            Secure checkout
          </span>
          <PayRow />
        </div>
      </div>

      <DetailsAccordion p={p} size={size} />
    </div>
  );
}
