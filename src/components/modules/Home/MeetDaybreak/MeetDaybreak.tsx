"use client";

import { ArrowIn } from "@/components/shared/ArrowIn";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { useStoreUI } from "@/components/modules/Store/StoreUI";
import { PRODUCT_BY_ID } from "@/data/products";
import { money } from "@/lib/money";
import { BeanPile } from "./BeanPile";
import { TornBag } from "./TornBag";

// Note swatches are illustration colours for each flavour, like the bag artwork.
const NOTES = [
  { color: "#7B4A33", name: "Milk chocolate", hint: "Round and sweet" },
  { color: "#C98B4B", name: "Toffee", hint: "Caramelized sugar" },
  { color: "#E9792F", name: "Orange", hint: "A little brightness" },
];

const METER = [
  { label: "Roast", on: 3, word: "Medium" },
  { label: "Body", on: 4, word: "Full" },
  { label: "Acidity", on: 2, word: "Gentle" },
];

export function MeetDaybreak() {
  const { add } = useStoreUI();
  const db = PRODUCT_BY_ID.daybreak;

  return (
    <section className="hv-meet" aria-labelledby="meet-h">
      <div className="hv-box hv-meet-box">
        <div className="hv-meet-stage">
          <div className="hv-glow" aria-hidden="true" />
          <div className="hv-slot hv-par">
            <span className="hv-shadow" aria-hidden="true" />
            <TornBag src={db.images.cutx} alt="A bag of Morrow Daybreak house blend" />
            <BeanPile />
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
          <ul className="jx-notes hx-stag">
            {NOTES.map((n) => (
              <li key={n.name}>
                <i style={{ backgroundColor: n.color }} />
                <b>{n.name}</b>
                <span>{n.hint}</span>
              </li>
            ))}
          </ul>
          <dl className="jx-meter hx-stag">
            {METER.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>
                  <span className="bar">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <i key={i} className={i <= m.on ? "on" : undefined} />
                    ))}
                  </span>
                  <em>{m.word}</em>
                </dd>
              </div>
            ))}
          </dl>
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
