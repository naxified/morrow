"use client";

import { ArrowIn } from "@/components/shared/ArrowIn";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { MEDIA } from "@/data/media";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";
import { TornBag } from "./TornBag";

export function MeetDaybreak() {
  const { add } = useStoreUI();
  const db = PRODUCT_BY_ID.daybreak;

  return (
    <section className="hv-meet" aria-labelledby="meet-h">
      <div className="hv-box hv-meet-box">
        <div className="hv-meet-stage">
          <div className="hv-glow" aria-hidden="true" />
          {/* a light sprinkle of grounds under the bag, multiplied onto the panel so it stays faint */}
          <img
            className="hv-grounds"
            src={MEDIA["grounds-800"]}
            srcSet={`${MEDIA["grounds-800"]} 800w, ${MEDIA["grounds-1400"]} 1400w`}
            sizes="(max-width: 860px) 540px, 900px"
            width={1400}
            height={778}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div className="hv-slot hv-par">
            <span className="hv-shadow" aria-hidden="true" />
            <TornBag src={db.images.cutx} alt="A bag of Morrow Daybreak house blend" />
          </div>
        </div>
        <div className="hv-meet-copy">
          <Eyebrow className="hx-up">No. 01 · Our house blend</Eyebrow>
          <h2 id="meet-h" className="hv-h2 hx-up">
            Meet <em>Daybreak.</em>
          </h2>
          <p className="hv-rate hx-up">
            <span className="stars5" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <b>{db.rating}</b>
            <span>{db.reviews} sample reviews</span>
            <span className="tag">Best seller</span>
          </p>
          <p className="hv-lead hx-up">{db.desc}</p>
          <p className="hv-lead hv-more hx-up">
            Roasted to a gentle medium so the chocolate comes first and the orange lifts the finish. It stays sweet for weeks after you open the bag.
          </p>
          <p className="hv-meet-facts hx-up">Brazil &amp; Colombia · Natural &amp; washed · Medium roast</p>
          <div className="jx-buy hx-up">
            <span className="pr">
              {money(db.price)}
              <small>12 oz · whole bean or ground</small>
            </span>
            <button className="btn btn-ink btn-ar" onClick={() => add("daybreak", undefined, document.querySelector(".hv-meet .tb-body"))}>
              Add to cart <ArrowIn />
            </button>
            <a className="link" href="#subscribe">
              Subscribe and save 15%
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
