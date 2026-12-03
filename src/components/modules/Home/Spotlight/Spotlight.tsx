"use client";

import Link from "next/link";
import { ArrowIn } from "@/components/shared/ArrowIn";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";

export function Spotlight() {
  const { add } = useStoreUI();
  const g = PRODUCT_BY_ID.guji;
  const spec = [
    ["Region", "Guji, Ethiopia"],
    ["Altitude", "1,950 to 2,200 m"],
    ["Process", g.process],
    ["Tastes like", g.notes.join(", ")],
  ];

  return (
    <section className="hv-guji" aria-labelledby="spot-h">
      <div className="hv-box hv-guji-box">
        <div className="hv-guji-copy">
          <Eyebrow light className="hx-up">
            Now roasting · New harvest
          </Eyebrow>
          <h2 id="spot-h" className="hv-h2 hx-up">
            Ethiopia <em>Guji.</em>
          </h2>
          <p className="hv-lead hx-up">{g.desc}</p>
          <dl className="jx-gspec hx-stag">
            {spec.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="jx-buy hx-up">
            <span className="pr">
              {money(g.price)}
              <small>12 oz bag</small>
            </span>
            <button className="btn btn-white btn-ar" onClick={() => add("guji")}>
              Add to cart <ArrowIn />
            </button>
            <Link className="link light" href="/product/guji">
              Details
            </Link>
          </div>
        </div>
        <div className="hv-guji-stage">
          <div className="hv-halo" aria-hidden="true" />
          <div className="hv-par">
            <img className="hv-gbag" src={g.images.cutx} alt="A bag of Morrow Ethiopia Guji" loading="lazy" />
          </div>
          <span className="hv-shadow g" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
