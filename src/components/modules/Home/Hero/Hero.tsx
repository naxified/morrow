"use client";

import Link from "next/link";
import { ArrowIn } from "@/components/shared/ArrowIn";
import { CountUp } from "@/components/shared/Motion/CountUp";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";
import { Icon } from "@/components/shared/Icon";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { MEDIA } from "@/data/media";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";
import { roastDate } from "@/lib/roast";
import { tint } from "@/lib/tint";
import { useNow } from "@/hooks/useNow";

export function Hero() {
  const { add } = useStoreUI();
  const now = useNow();
  const db = PRODUCT_BY_ID.daybreak;

  return (
    <section className="hv-hero" aria-labelledby="hx-h1">
      <div className="hv-frame">
        <video className="hv-video" src={MEDIA["v-beans"]} poster={MEDIA["v-beans-poster"]} autoPlay muted loop playsInline aria-hidden="true" />
        <div className="hv-shade" aria-hidden="true" />
        <div className="hv-spot" aria-hidden="true" />
        <div className="hv-in">
          <p className="hv-kick">
            <i className="live" aria-hidden="true" />
            <span>{now ? roastDate(now) : "Roasted every Tuesday"}</span>
          </p>
          <RiseTitle id="hx-h1" className="hv-h1" text="Coffee worth" accent="waking up" after=" for." />
          <p className="hv-sub">Small-batch coffee roasted in Portland every Tuesday and at your door the same week. Real farms, real dates, nothing stale.</p>
          <div className="hv-ctas">
            <Link className="btn btn-white btn-ar" href="/shop" data-magnet>
              Shop coffee <ArrowIn />
            </Link>
            <a className="btn btn-glass" href="#finder" data-magnet>
              Find your coffee
            </a>
          </div>
        </div>
        <ul className="hv-stats" aria-label="Why Morrow">
          <li>
            <b>
              <CountUp to={4.8} decimals={1} />
              <i className="st" aria-hidden="true" />
            </b>
            <span>
              <CountUp to={1240} /> sample reviews
            </span>
          </li>
          <li>
            <b>
              <CountUp to={48} suffix=" h" />
            </b>
            <span>roaster to your door</span>
          </li>
          <li>
            <b>Free</b>
            <span>US shipping over $40</span>
          </li>
        </ul>
        <div className="hv-card">
          {/* warmth rising off a fresh roast */}
          <svg className="hv-steam" viewBox="0 0 80 90" aria-hidden="true">
            <path d="M22 86c-8-12 8-20 0-32s8-22 0-34" />
            <path d="M40 86c-8-12 8-20 0-32s8-22 0-34" />
            <path d="M58 86c-8-12 8-20 0-32s8-22 0-34" />
          </svg>
          <Link className="hv-card-img" href="/product/daybreak" style={{ backgroundColor: tint(db.bg, 0.8) }}>
            <img src={db.images.cut} alt="A bag of Morrow Daybreak" />
          </Link>
          <div className="hv-card-txt">
            <span className="k">No. 01 · House blend</span>
            <Link className="n" href="/product/daybreak">
              Daybreak
            </Link>
            <span className="d">Milk chocolate, toffee, orange</span>
          </div>
          <div className="hv-card-buy">
            <span className="pr">{money(db.price)}</span>
            <button className="hv-plus" data-magnet aria-label="Add Daybreak to cart" onClick={(e) => add("daybreak", undefined, e.currentTarget.closest(".hv-card")?.querySelector(".hv-card-img img"))}>
              <Icon name="plus" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
