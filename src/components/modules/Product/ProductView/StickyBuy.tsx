import { money2 } from "@/lib/money";
import type { Product } from "@/types/product.types";
import type { Purchase } from "./usePurchase";

/** Slim bar that slides up with the price and add button once the main buttons scroll away. */
export function StickyBuy({ p, buy, show }: { p: Product; buy: Purchase; show: boolean }) {
  return (
    <div className={show ? "sticky-buy on" : "sticky-buy"} aria-hidden={!show}>
      <div className="wrap sb-in">
        <div className="sb-th">
          <img src={p.images.img} alt="" />
        </div>
        <div className="sb-name">
          <b>{p.name}</b>
          <span>{buy.summary}</span>
        </div>
        <span className="sb-price">{money2(buy.total)}</span>
        <button className="btn btn-ink" tabIndex={-1} onClick={buy.addToCart}>
          {buy.addLabel}
        </button>
      </div>
    </div>
  );
}
