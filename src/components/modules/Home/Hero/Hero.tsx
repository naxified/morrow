"use client";

import Link from "next/link";
import { ArrowIn } from "@/components/shared/ArrowIn";
import { CountUp } from "@/components/shared/Motion/CountUp";
import { Icon } from "@/components/shared/Icon";
import { RiseTitle } from "@/components/shared/Motion/RiseTitle";
import { CupSteam } from "./CupSteam";
import { HeroBeans } from "./HeroBeans";
import { MEDIA } from "@/data/media";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";

export function Hero() {
  const db = PRODUCT_BY_ID.daybreak;

  return (
    <section className="hv-hero" aria-labelledby="hx-h1">
      <div className="hv-frame">
        <video className="hv-video" src={MEDIA["v-beans"]} poster={MEDIA["v-beans-poster"]} autoPlay muted loop playsInline aria-hidden="true" />
        <div className="hv-shade" aria-hidden="true" />
        <div className="hv-spot" aria-hidden="true" />
        <div className="hv-in">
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
        {/* An info card, not a buy button: the whole card opens the Daybreak page. */}
        <Link className="hv-card" href="/product/daybreak">
          <span className="hv-card-img">
            <span className="hv-cup">
              <CupSteam />
              <img src={MEDIA.cup} alt="A Morrow mug of Daybreak" width={760} height={640} />
            </span>
          </span>
          <span className="hv-card-txt">
            <span className="k">No. 01 · House blend</span>
            <span className="n">Daybreak</span>
            <span className="d">Milk chocolate, toffee, orange</span>
          </span>
          <span className="hv-card-go">
            <span className="pr">{money(db.price)}</span>
            <span className="go">
              Shop <Icon name="arrowRight" small />
            </span>
          </span>
          <HeroBeans />
        </Link>
      </div>
    </section>
  );
}
